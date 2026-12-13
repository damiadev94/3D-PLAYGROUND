/**
 * Screen-space refraction lens. GLSL kept as TypeScript strings (same
 * convention as EXP-005): no bundler loader, no extra dependency.
 *
 * Optical model (an approximation, not a ray tracer): a flat magnifier with a
 * rounded bevel, like a thick glass disc.
 * - Magnification is uniform across the lens: samples are pulled towards the
 *   centre by 1 / magnification. This is the dominant effect.
 * - Refraction only happens on a narrow bevel at the rim (uBevelWidth, as a
 *   fraction of the radius): there, samples are pushed outwards with a
 *   quadratic ramp, so the edge bends and compresses what lies around it.
 * - Dispersion scales the whole displacement per wavelength (blue bends more
 *   than red). Because the zoom displacement grows with the distance to the
 *   centre, fringes are faint in the middle and stronger towards the rim,
 *   peaking on the bevel. RGB is rebuilt from SAMPLES spectral taps.
 */

export const lensVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    // The 2×2 plane is already in clip space: camera matrices are ignored.
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const lensFragmentShader = /* glsl */ `
  #ifndef SAMPLES
  #define SAMPLES 3
  #endif

  uniform sampler2D uScene;
  uniform vec2 uResolution;   // drawing-buffer size in px
  uniform vec2 uCenter;       // lens centre in UV (0..1)
  uniform float uRadius;      // lens radius in drawing-buffer px
  uniform float uPixelRatio;
  uniform float uRefraction;  // bevel push at the rim, as a fraction of the radius
  uniform float uBevelWidth;  // bevel width, as a fraction of the radius
  uniform float uMagnification;
  uniform float uDispersion;
  uniform float uRim;
  uniform float uDebug;

  varying vec2 vUv;

  // Triangular spectral response centred on red (t=0), green (0.5), blue (1).
  // With 3 taps this degenerates to pure R/G/B channels; with 8 taps the
  // overlapping lobes give a smoother rainbow.
  vec3 spectralWeight(float t) {
    return max(vec3(0.0), 1.0 - abs(vec3(t) - vec3(0.0, 0.5, 1.0)) * 2.0);
  }

  void main() {
    vec2 centerPx = uCenter * uResolution;
    vec2 toFrag = vUv * uResolution - centerPx;
    float dist = length(toFrag);
    float radius = max(uRadius, 1.0);
    // Pixel footprint, computed before any branch (derivatives need uniform flow).
    float aa = max(fwidth(dist), 1.0);

    vec3 base = texture2D(uScene, vUv).rgb;

    // Outside the lens and its rim: plain copy, no extra taps.
    if (dist > radius + 3.0 * aa) {
      gl_FragColor = vec4(base, 1.0);
      #include <colorspace_fragment>
      return;
    }

    float d = min(dist / radius, 1.0);
    vec2 dir = dist > 0.0 ? toFrag / dist : vec2(0.0);
    // 0 on the flat part of the lens, 1 at the rim.
    float bevel = smoothstep(1.0 - max(uBevelWidth, 0.001), 1.0, d);

    vec2 lensed = toFrag / uMagnification + dir * bevel * bevel * uRefraction * radius;
    vec2 displacement = lensed - toFrag;

    vec3 sum = vec3(0.0);
    vec3 weights = vec3(0.0);
    for (int i = 0; i < SAMPLES; i++) {
      float t = float(i) / float(SAMPLES - 1);
      vec3 w = spectralWeight(t);
      vec2 samplePx = centerPx + toFrag + displacement * (1.0 + uDispersion * (2.0 * t - 1.0));
      sum += texture2D(uScene, clamp(samplePx / uResolution, 0.0, 1.0)).rgb * w;
      weights += w;
    }
    vec3 lensColor = sum / weights;

    // Glass cues: the bevel catches light + a soft top-left highlight on it.
    float highlight = smoothstep(0.4, 1.0, dot(dir, normalize(vec2(-0.7, 0.7))));
    lensColor += bevel * (0.06 + highlight * 0.12) * uRim;

    if (uDebug > 0.5) {
      // Flat zone in blue, bevel ramp in red→yellow, push direction in green.
      lensColor = mix(vec3(0.15, 0.3, 0.9), vec3(1.0, bevel, 0.0), step(0.001, bevel)) * (0.6 + 0.4 * dir.y);
    }

    float inside = 1.0 - smoothstep(radius - aa, radius + aa, dist);
    vec3 color = mix(base, lensColor, inside);

    float rimHalfWidth = 0.75 * uPixelRatio;
    float ring = 1.0 - smoothstep(rimHalfWidth, rimHalfWidth + aa, abs(dist - radius));
    color = mix(color, vec3(1.0), ring * uRim);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

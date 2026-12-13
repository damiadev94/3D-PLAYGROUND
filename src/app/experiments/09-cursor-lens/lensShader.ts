/**
 * Screen-space refraction lens. GLSL kept as TypeScript strings (same
 * convention as EXP-005): no bundler loader, no extra dependency.
 *
 * Optical model (an approximation, not a ray tracer): the lens is a spherical
 * cap of height h = sqrt(1 - d²), d = distance to the centre / radius.
 * - Magnification pulls sample positions towards the centre (zoom in).
 * - Refraction pushes them outwards with (1 - h)^1.5, so the effect is ~0 in
 *   the middle and strongest at the rim: what lies just outside the lens is
 *   compressed into its edge, like a glass ball.
 * - Dispersion scales that displacement per wavelength (blue bends more than
 *   red) and reconstructs RGB from SAMPLES spectral taps.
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
  uniform float uRefraction;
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
    float h = sqrt(1.0 - d * d);
    vec2 dir = dist > 0.0 ? toFrag / dist : vec2(0.0);

    vec2 lensed = toFrag / uMagnification + dir * pow(1.0 - h, 1.5) * uRefraction * radius;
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

    // Glass cues: fresnel-like brightening towards the rim + a soft top-left highlight.
    float fresnel = pow(1.0 - h, 3.0);
    float highlight = smoothstep(0.75, 1.0, d) * smoothstep(0.4, 1.0, dot(dir, normalize(vec2(-0.7, 0.7))));
    lensColor += (fresnel * 0.07 + highlight * 0.12) * uRim;

    if (uDebug > 0.5) {
      // Visualise the cap normal: xy = direction × slope, z = height.
      lensColor = vec3(dir * (1.0 - h) * 0.5 + 0.5, h);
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

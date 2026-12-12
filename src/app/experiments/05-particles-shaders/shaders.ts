/**
 * GLSL kept as TypeScript strings: no bundler loader or extra dependency.
 * Three.js injects the standard uniforms/attributes (projectionMatrix,
 * modelViewMatrix, position) for ShaderMaterial.
 */

export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute float aSeed;

  varying float vSeed;
  varying float vRadius;

  void main() {
    vec3 p = position;
    float radius = length(p.xz);

    // Differential rotation: inner particles orbit faster than outer ones.
    float angle = uTime * (0.25 + 1.2 / (radius + 0.6));
    float s = sin(angle);
    float c = cos(angle);
    p.xz = mat2(c, -s, s, c) * p.xz;

    // Procedural vertical breathing, phase-shifted per particle.
    p.y += sin(uTime * 1.6 + aSeed * 12.0 + radius * 1.5) * 0.12;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective-correct size, scaled by device pixel ratio.
    gl_PointSize = uSize * uPixelRatio * (0.4 + aSeed) / -mvPosition.z;

    vSeed = aSeed;
    vRadius = radius;
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;

  varying float vSeed;
  varying float vRadius;

  void main() {
    // Soft round sprite from the point's own UV.
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, distanceToCenter);
    if (alpha < 0.01) discard;

    vec3 color = mix(uColorInner, uColorOuter, clamp(vRadius / 5.0, 0.0, 1.0));
    color += vSeed * 0.15;

    gl_FragColor = vec4(color, alpha * 0.85);
  }
`;

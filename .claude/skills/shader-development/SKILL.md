---
name: shader-development
description: Custom GLSL shader development in this playground with Three.js ShaderMaterial - uniforms, attributes, varyings, vertex and fragment shaders, procedural motion and patterns, particles with Points and BufferGeometry, blending and GPU performance. Use when writing or debugging a ShaderMaterial, a particle system or any procedural GPU effect.
---

# Shader development

## When to use
Effects not achievable with built-in materials, GPU particle systems, procedural animation. First check whether a built-in material or `onBeforeCompile` patch is enough.

## Procedure
1. **Keep GLSL as TS strings** in a `shaders.ts` file next to the experiment, tagged `/* glsl */` for editor highlighting. No loader dependency.
2. **Decide what lives where:**
   - Attributes (per vertex/particle, static): position, random seed, size variation.
   - Uniforms (per draw, change per frame): time, speed, pixel ratio, colours.
   - Varyings: values the fragment shader needs from the vertex stage.
3. **Geometry** declared in JSX: `<bufferGeometry><bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} /></bufferGeometry>`. Generate data with a **seeded PRNG** in `useMemo` keyed by count.
4. **Uniforms object** created once with `useMemo(() => ({...}), [])` and passed to `<shaderMaterial uniforms>`. Update values per frame **through the material ref** (lint rule `react-hooks/immutability`).
5. **Time:** accumulate `uTime += delta * speed` so speed changes don't jump.
6. **Points:** `gl_PointSize = size * uPixelRatio / -mvPosition.z`; soft sprite in the fragment from `gl_PointCoord`; `discard` near-zero alpha.
7. **Blending:** additive + `depthWrite={false}` + `transparent` for glow particles. Disable antialias on particle-only canvases.
8. **Replacing buffers:** change `key` to remount; never resize a BufferAttribute in place.

## Good practices
- Do per-particle work in the vertex shader, not on the CPU.
- Keep fragment shaders cheap: fill rate dominates with large points and additive blending.
- Use `precision` defaults from Three; avoid branching on varyings when a `mix/step` works.
- Expose 1–3 meaningful parameters as HTML controls (count, speed, size).

## Common mistakes
- Forgetting `uPixelRatio` → points look tiny on HiDPI.
- Mutating the memoized uniforms object (lint error) instead of the material's uniforms.
- Using `Math.random()` in render → different field every render.
- Huge point sizes with additive blending → GPU fill-rate bottleneck on mobile.
- Shader compile errors only visible in console: always check console after edits.

## Validation
- No shader compile warnings/errors in console.
- Changing count repeatedly does not grow memory (`?stats`, `renderer.info.memory.geometries`).
- FPS stable at the default count on the target device class (manual, real GPU).

## References
- The Book of Shaders: https://thebookofshaders.com/ · ShaderMaterial docs: https://threejs.org/docs/#api/en/materials/ShaderMaterial
- Example in repo: `src/app/experiments/05-particles-shaders/`

---
name: threejs-fundamentals
description: Three.js fundamentals applied in this playground - scene graph and object hierarchy, cameras, renderer settings, geometry, materials, lights, shadows, textures and environment maps. Use when deciding how a scene is lit, framed or structured, when choosing material models, configuring shadows or environment, or debugging why something renders dark, washed out, invisible or aliased.
---

# Three.js fundamentals

## When to use
- Designing or reviewing a scene's structure, lighting, materials or camera.
- Debugging rendering output (black objects, missing shadows, wrong colours, z-fighting).
- Deciding whether a feature needs raw Three.js or is covered by R3F/drei (see `r3f-development`).

## Procedure
1. **Scene graph first.** Sketch the hierarchy: `scene > group (logical unit) > mesh (geometry + material)`. Transform groups, not every mesh. Lights and cameras are objects too.
2. **Camera.** `PerspectiveCamera` by default. Pick FOV for intent (35–50 neutral, <25 telephoto/compressed, >60 wide/dramatic). Keep `near`/`far` as tight as the scene allows (depth precision). After changing `fov`/`aspect` call `updateProjectionMatrix()`.
3. **Renderer.** R3F already sets sRGB output and ACES tone mapping. Clamp DPR (`ExperimentCanvas` default `[1, 2]`). Enable `shadows` on the Canvas only if the experiment uses them.
4. **Materials** — pick the cheapest model that achieves the look:
   - `MeshBasicMaterial`: unlit (UI, helpers, emissive-looking).
   - `MeshLambertMaterial`: cheap diffuse.
   - `MeshStandardMaterial`: PBR (roughness/metalness) — default.
   - `MeshPhysicalMaterial`: clearcoat, transmission, sheen, iridescence — expensive; transmission adds a render pass.
5. **Lights.** Ambient/hemisphere for base fill, one directional (key) for shape and shadows, point/spot for accents. PBR needs an **environment map** for believable metals; prefer drei `<Environment>` with `<Lightformer>` children (procedural, no download) before HDR files.
6. **Shadows.** Opt-in per object (`castShadow`, `receiveShadow`). Fit the directional shadow camera (`shadow-camera-left/right/top/bottom/far`) tightly around the casters. Start `shadow-mapSize` at 1024; raise only with evidence. Tune `shadow-bias` (acne) and `shadow-normalBias` (peter-panning). Static scenes: consider `ContactShadows` or baked shadows.
7. **Textures.** Colour maps in sRGB, data maps (normal, roughness, metalness, AO) in linear. Power-of-two sizes, mipmaps on; see `3d-asset-pipeline` for compression.

## Good practices
- Reuse geometries/materials across meshes; use `InstancedMesh` for many copies (see EXP-008).
- Keep units consistent: 1 unit = 1 metre.
- Use helpers (`gridHelper`, `axesHelper`) while building; remove or gate them for final states.
- Background colour and fog colour should match for depth fade.

## Common mistakes
- Metals look black → no environment map.
- Everything washed out → too much ambient light; reduce and rely on environment + key light.
- Shadows missing → Canvas `shadows` flag, light `castShadow`, mesh `castShadow`/`receiveShadow`, or shadow camera too small.
- Z-fighting on coplanar planes → offset slightly (`position-y={0.001}`) or `polygonOffset`.
- Changing `fov` without `updateProjectionMatrix()`.

## Validation
- Lighting reads clearly from the default camera and from the extremes the controls allow.
- No shadow acne / peter-panning at the default view.
- Draw calls and triangle count within the budget in `docs/standards/3d-performance.md` (check with `?stats` and `renderer.info`).

## References
- Three.js manual: https://threejs.org/manual/
- Material reference and cost notes: [materials.md](materials.md)

---
name: 3d-asset-pipeline
description: Production and integration of 3D assets in this playground - glTF/GLB, Blender export settings, geometry and texture optimization, Draco and Meshopt compression, KTX2 textures, folder and naming conventions, loading with drei and licensing/attribution records. Use when adding, replacing or optimizing any model, texture, HDR or font asset.
---

# 3D asset pipeline

## When to use
Before adding any file to `public/models`, `public/textures`, `public/images` or `public/fonts`, and when an experiment loads slowly.

## Procedure
1. **Is an asset needed?** Prefer procedural geometry (EXP-007 bottle is a `LatheGeometry`) and procedural environments (`Lightformer`) when they prove the point. Not every experiment needs Blender or external tools.
2. **Licence first.** Only assets with explicit rights (own work, CC0, CC-BY with attribution, purchased licence). Record every asset in `public/ASSETS.md`: file, source URL, author, licence, date, modifications. No record → no commit.
3. **Format:** GLB (binary glTF) for models; KTX2 (Basis) or WebP for textures; HDR/EXR only when procedural environments are not enough (keep ≤ 1k for backgrounds).
4. **Blender export (when used):** apply transforms, +Y up, metres, glTF Binary, include only selected, materials as Principled BSDF, bake complex node setups, remove unused data.
5. **Optimize:** merge meshes sharing a material, remove hidden faces, keep textures power-of-two and ≤ 2048 unless justified. Compress geometry with Draco or Meshopt; compress textures to KTX2 where supported. Tools (e.g. `gltf-transform`) are run manually and are **not** project dependencies unless a decision is registered.
6. **Place and name:** `public/models/<experiment-slug>/<asset-name>.glb`, kebab-case, no spaces. Shared assets go to `public/models/shared/` only at the second consumer.
7. **Load:** `useGLTF(url)` (drei handles Draco/Meshopt decoders) inside the scene under Suspense; `useGLTF.preload(url)`. Textures with `useTexture`; set `colorSpace` correctly.
8. **Measure:** file size, triangle count, draw calls, texture memory — record them in the experiment README.

## Good practices
- One material per logical surface; atlases for many small textures.
- Keep a source file outside `public/` only if it is small; otherwise reference its location.
- Decoders (Draco/Basis) are loaded from drei's defaults (CDN). If offline/self-hosting is required, register a decision and serve them from `public/`.

## Common mistakes
- Committing un-licensed or unattributed assets.
- 4K textures for objects that cover 200px on screen.
- Forgetting to dispose cloned materials/textures created imperatively.
- Scale/orientation fixed in code instead of at export.

## Validation
- `public/ASSETS.md` entry exists for every new file.
- Network panel: asset sizes as expected, no 404s; E2E has no console errors.
- Scene still meets `docs/standards/3d-performance.md` budgets.

## References
- Standard: `docs/standards/asset-management.md`
- glTF: https://www.khronos.org/gltf/ · gltf-transform: https://gltf-transform.dev/

# EXP-009 — Cursor Refraction Lens

Registry entry: `src/data/experiments.ts` (slug `09-cursor-lens`). Objective, criteria and status live there.
Technique entry: `docs/knowledge-base/techniques/KB-TEC-001-screen-space-refraction-lens.md`.

## Files

- page.tsx — metadata + shell (server); lists test images through `imageLibrary.ts`
- imageLibrary.ts — server-only folder scan (`node:fs`), never imported by client code
- lensTypes.ts — types and folder constants shared by server and client
- CursorLensExperiment.tsx — controls, content selection, file upload (object URLs)
- LensPass.tsx — render target, portal, pointer tracking, damped motion, manual render loop
- lensShader.ts — fullscreen lens GLSL (uniform zoom, rim bevel, spectral taps, rim line)
- ContentScene.tsx — what the lens refracts: cover-fitted backdrop + 3D capsule
- contentTexture.ts — procedural CanvasTexture backdrop (system fonts)
- lensPresets.ts — presets and quality options as data

## Test images

| Folder | Committed? | Use |
|---|---|---|
| `public/textures/09-cursor-lens/` | yes | Licensed images only (own work, CC0, CC-BY). Add a row to `public/ASSETS.md`. |
| `public/textures/09-cursor-lens/local/` | **no** (git-ignored) | Any image, for quick local tests. |
| "Load image from disk" button | nothing stored | One-off tests; the file stays in the browser (object URL). |

Formats: PNG, JPEG, WebP, AVIF. Images are cover-fitted to the viewport. With `npm run dev`, a page reload picks up new files. A production build lists the folders **at build time**: rebuild after adding images.

## Implementation notes

- Order per frame (`useFrame` priority 1): content scene → MSAA half-float target → lens quad → screen.
- No tone mapping in the lens pass (`toneMapped={false}`): images keep their original colours; the shader only converts linear → sRGB (`colorspace_fragment`).
- The quality switch changes the `SAMPLES` define: the material is remounted (`key`) to recompile.
- Pointer is tracked on `window` (the control panel does not interrupt it). With no active pointer the lens follows an idle Lissajous path; with reduced motion it sits in the centre and has no inertia.

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-12 | Initial implementation (technique B: screen-space lens pass) | Headless captures: magnification, edge compression and spectral fringes are visible on stripes and type; the rim is clean. The glass cues (fresnel/highlight) were too strong in the first capture and were reduced. | static ✔ · build ✔ · functional ✔ (E2E incl. upload + quality switch) · visual: headless captures reviewed by the implementer, human review and mobile pending · performance: not verified (SwiftShader only) |
| 2026-12-12 | Optical model changed after human review against the reference: spherical cap → flat magnifier + rim bevel. New control: edge width. Magnification up to 2.5×; Reference preset 1.5× zoom, 14% bevel, dispersion 0.08 | The cap model bent the whole lens (fisheye) and its outward push cancelled the zoom. Now the grid stays straight inside the lens, only the bevel bends, fringes grow towards the rim. | static ✔ · build ✔ · functional ✔ · visual: headless captures reviewed by the implementer; human review pending · performance: not verified |

---
id: KB-RES-001
name: Cursor-following refraction lens over web content
kind: research
status: experimental
categories: [rendering, shaders, interaction]
technologies: [three, react-three-fiber, drei, glsl]
origin: [EXP-009]
created: 2026-12-12
updated: 2026-12-12
outcome: promoted-to:KB-TEC-001
---

# KB-RES-001 — Cursor-following refraction lens over web content

## Question
How can a circular "glass lens" that follows the cursor (magnification, stronger bending near the rim, prism-like colour fringes, thin bright rim, smooth follow) be rendered over live web content, with good quality at an acceptable cost?

## Hypothesis
A screen-space post pass (content → render target → lens fragment shader) gives the best control/cost ratio. It would be wrong if the effect needs real 3D thickness or cannot run at 60 fps on mid-range GPUs.

## Prior knowledge
- KB-REJ-002: Three.js transmission does not see other transmissive objects and adds a render pass per material. Relevant to the mesh-based option.
- `docs/standards/3d-performance.md`: transmission is expensive; clamp DPR on fill-rate-heavy scenes.
- No entry existed on render targets, screen-space distortion or pointer lenses.

## Sources
| Source | Type | Key point |
|---|---|---|
| Three.js `WebGLRenderTarget`, `ShaderMaterial` docs (threejs.org/docs) | official docs | Offscreen rendering + custom fullscreen shader, no extra dependency. |
| drei `useFBO`, `MeshTransmissionMaterial` (drei.docs.pmnd.rs) | official docs | `useFBO` follows canvas size × DPR; MTM offers chromatic aberration with its own buffer at higher cost. |
| MDN `backdrop-filter`, SVG `feDisplacementMap` | official docs | Only Chromium accepts `url()` SVG filters in `backdrop-filter`; does not affect WebGL pixels. |

## Method
Alternatives compared on quality, cost, complexity and compatibility; the chosen one implemented in EXP-009 and inspected in headless captures (procedural type, stripes, 3D capsule).

| Option | Quality | Cost | Complexity | Compatibility | Verdict |
|---|---|---|---|---|---|
| A. CSS `backdrop-filter` + SVG displacement | medium, dispersion hard | low | low | Chromium only | not pursued |
| B. Screen-space lens pass (render target + shader) | high, each cue controllable | 1 fullscreen pass + 3–8 taps inside the lens | medium | WebGL2 everywhere | **chosen** |
| C. 3D lens mesh with `MeshTransmissionMaterial` | high, physical, less art control | transmission pass + samples | medium | OK | candidate for a later comparison |
| D. DOM capture (html2canvas) → texture | low | very high | medium | — | not pursued (not live) |

## Results
| Date | Trial | Observation | Evidence |
|---|---|---|---|
| 2026-12-12 | Option B in EXP-009, Reference and Prism presets | **Observed:** centre magnification, compression at the rim, RGB fringes on type and stripes, antialiased rim; no console errors. **Inferred:** cost is bounded by the lens area (taps only inside it). | headless captures (SwiftShader); E2E `EXP-009 lens presets, quality switch and image upload` |
| 2026-12-12 | Human comparison with the reference | **Observed (human):** the spherical-cap model deformed the whole lens and showed little zoom; the reference is mostly uniform zoom + dispersion, with refraction only at the edge. Model changed to uniform zoom + narrow rim bevel; headless captures show a straight grid inside the lens. | human review of a test image; headless captures |

## Conclusion
- Hypothesis confirmed for quality and functionality; performance **not verified** (no real-GPU measurement).
- Next step: promoted to KB-TEC-001 (`implemented`). Options A and D are not rejected entries: they were not implemented. Option C is open for a comparative trial.

## Open questions
- Real-GPU cost of 8 taps at DPR 1.5 on mobile.
- Does option C read better on photographic content, and at what cost?
- Refracting HTML text would need the text to be rendered in WebGL.

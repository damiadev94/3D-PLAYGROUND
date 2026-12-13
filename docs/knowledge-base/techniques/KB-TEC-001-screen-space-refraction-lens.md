---
id: KB-TEC-001
name: Screen-space refraction lens (cursor-following)
kind: technique
status: implemented
categories: [rendering, shaders, interaction]
technologies: [three, react-three-fiber, drei, glsl]
origin: [EXP-009]
created: 2026-12-12
updated: 2026-12-12
superseded-by:
evidence: []
---

# KB-TEC-001 — Screen-space refraction lens (cursor-following)

> A circular glass lens that follows the pointer and magnifies, bends and disperses whatever WebGL content lies beneath it, using one offscreen render and one fullscreen shader pass.

## Problem
Show an optical lens (magnifier / prism) over live rendered content, with art-directable magnification, edge refraction and chromatic dispersion, without a post-processing library and without the cost and limits of physical transmission.

## Result
The lens damps towards the pointer (idle path without one), grows in on mount, magnifies the centre, compresses what lies just outside into its edge, and splits high-contrast edges into colour fringes. Outside the lens the image is an exact copy.

## Architecture
```mermaid
sequenceDiagram
  participant W as window pointer events
  participant R as pointer ref
  participant F as useFrame (priority 1)
  participant T as render target (MSAA, half float)
  participant Q as fullscreen quad + lens shader
  W->>R: UV position, active flag (no React state)
  F->>R: damp lens position and radius
  F->>T: render content scene (portal)
  F->>Q: write uniforms
  F->>Q: render main scene (only the quad) to screen
```
- The content lives in its own `Scene` via `createPortal`; it is never drawn to screen directly.
- Who writes what: pointer listeners → ref; frame loop → uniforms; React state → settings only (user input).

## Stack
| Technology | Version tested | Required? | Notes |
|---|---|---|---|
| three | 0.187 | yes | WebGL2 (`fwidth`, MSAA render targets) |
| @react-three/fiber | 9.8 | optional | Pattern maps 1:1 to plain Three.js |
| @react-three/drei | 10.7 | optional | Only `useFBO` |

## Implementation
- **Structure:** lens pass (target + quad + loop), lens shader, content scene, settings as data.
- **Optical model:** flat magnifier with a rounded bevel. `d` = distance / radius, `bevel = smoothstep(1 - bevelWidth, 1, d)`.
  `lensed = p / magnification + dir · bevel² · refraction · radius`; per spectral tap `t ∈ [0,1]`, the sample offset is the base displacement × `(1 + dispersion · (2t - 1))`. Triangular RGB weights, normalised per channel, so 3 taps = pure R/G/B and 8 taps = smoother spectrum.
- **Rim:** `smoothstep` on `|dist - radius|` with `fwidth` antialiasing; width scales with DPR.
- **Colour:** the target is linear; output through `colorspace_fragment`, `toneMapped={false}`.
- **Reference code:** `src/app/experiments/09-cursor-lens/lensShader.ts`, `LensPass.tsx` (playground readers).
- **API / configuration:** radius (CSS px), magnification 1–2.5, refraction 0–1, bevel width 0.02–0.5 (fraction of radius), dispersion 0–0.5, rim 0–1, follow speed (damping lambda), quality 3 | 8 taps.
- **Procedure:**
  1. Create a fullscreen render target (`useFBO({ samples: 4 })`).
  2. Mount content in a separate `Scene` with `createPortal`.
  3. Add a 2×2 plane with a shader that writes `gl_Position = vec4(position.xy, 0, 1)`.
  4. In `useFrame(…, 1)`, render content → target, then the main scene → screen.
  5. Track the pointer in a ref and damp it in the loop.

## Integration
| Part | Classification | Notes |
|---|---|---|
| Lens fragment shader | reusable as-is | Needs `uScene`, resolution, centre, radius uniforms |
| Lens pass component | needs adaptation | R3F 9; plain Three.js needs its own loop |
| Content scene / presets | concept to re-implement | Experiment-specific |

## Validation
| Level | Result | Evidence | Environment |
|---|---|---|---|
| Static | passed | lint + typecheck | Node, TS 6 |
| Build | passed | `npm run build` (route prerendered) | Next 16.5 |
| Functional | passed | E2E: canvas renders, presets, quality recompile, debug, image upload, back to procedural, no console errors | Chromium + SwiftShader |
| Visual | not verified | headless captures reviewed by the implementer only; human review and mobile pending | — |
| Performance | not verified | no real-GPU measurement | — |

Acceptance criteria:
- [x] Outside the lens the output equals the input.
- [x] Magnification, refraction and dispersion are independently controllable.
- [ ] Rim antialiased at DPR 1 and 2 (human review).
- [ ] ≥ 60 fps at DPR 1.5 with 8 taps on a mid-range desktop GPU; ≥ 30 fps on a mid-range phone.
- [ ] No GPU memory growth after 20 image/quality switches.

## Performance
Not measured. Expected cost: one extra full-resolution render target (half float, MSAA ×4) and one fullscreen pass; 1 tap outside the lens, 1 + SAMPLES inside.

## Compatibility
Tested only on headless Chromium (SwiftShader). WebGL2 required (Three.js r163+). Untested: Safari, Firefox, mobile GPUs.

## Limitations
- A spherical-cap displacement over the whole radius reads as a fisheye and fights the zoom; keep refraction on a narrow bevel when the goal is a magnifier.
- Only refracts what is rendered into the target; HTML over the canvas is unaffected.
- Screen-space approximation: no real thickness, no internal reflection, no parallax with depth.
- Samples outside the screen are clamped (edge smear when the lens touches the border).

## References
- Three.js docs: WebGLRenderTarget, ShaderMaterial (https://threejs.org/docs/).
- drei docs: useFBO (https://drei.docs.pmnd.rs/).
- Research and alternatives: KB-RES-001.

## Reuse
Hero sections with a cursor magnifier, product reveals, "inspect" interactions over WebGL imagery. Do not use it when the content is HTML (use a WebGL text/image representation first) or when physically correct glass with thickness is required (see KB-REJ-002 and `MeshTransmissionMaterial`).

## History
| Date | Change | Status |
|---|---|---|
| 2026-12-12 | Created from EXP-009 | implemented |
| 2026-12-12 | Model changed: spherical cap (fisheye; the edge push cancelled the zoom) → uniform zoom + rim bevel, after human comparison with the visual reference | implemented |

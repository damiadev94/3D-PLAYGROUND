# Initial knowledge audit — 2026-12-12

- **Scope:** the eight baseline experiments (EXP-001…EXP-008) and the shared modules they use, at commit `7ff8d3e`.
- **Method:** source reading, experiment READMEs, registry entries, E2E suites, the SPEC-001 setup audit and the decision register. **No code was run or changed for this audit**; no new measurements were taken.
- **Goal:** identify knowledge with reuse value and what is missing to trust it. This report lists **opportunities**: it does not create entries or packages, and it promotes nothing.

## Evidence available today
| Level | State for all eight experiments | Source |
|---|---|---|
| Static / build | passed (2026-12-11) | SPEC-001 setup audit |
| Functional | passed: render without console errors, no-WebGL fallback, navigation; scroll end-to-end + pin cleanup (EXP-004/008); control smoke tests (EXP-002/005/006) | `tests/e2e/*.spec.ts` |
| Visual | headless captures reviewed by an agent at 1280×720; **human review pending** | SPEC-001 setup audit |
| Performance | **not verified** — only SwiftShader frame intervals, which are not evidence | SPEC-001 setup audit, DEC-011 |
| Reduced motion | implemented in code; **no automated test** | `tests/e2e/` has no `emulateMedia` usage |
| Memory / disposal | by construction (JSX resources, `key` remounts, `useGSAP` revert); **never measured** (`renderer.info.memory` not captured) | — |
| Compatibility | Chromium (Playwright) desktop + mobile emulation only | `playwright.config.ts` |

Consequence: no candidate can be above **`implemented`** today. Some shared modules are close to `tested` because existing E2E suites already exercise them.

## Cross-cutting candidates (shared modules)
These come from code used by several experiments, so they have the highest reuse value.

| Candidate | Proposed kind | Source | Technique demonstrated | Evidence already present | Missing to promote |
|---|---|---|---|---|---|
| Resilient R3F canvas (WebGL probe → HTML fallback, error boundary + retry remount, Suspense, DPR clamp, `?stats`, `data-canvas-state` test hook) | component (`KB-CMP`) | `src/components/canvas/ExperimentCanvas.tsx`, `SceneErrorBoundary.tsx`, `src/lib/three/webgl.ts`, `src/hooks/useWebGLSupport.ts` | Progressive enhancement of a WebGL scene in an SSR framework | 8 consumers; fallback E2E on 8 routes; canvas-ready E2E on 8 routes | Acceptance criteria; test of the error/retry path; check of context-loss handling (not implemented); real-browser compatibility beyond Chromium |
| Scroll → ref → damped frame loop | implementation pattern (`KB-PAT`) | `src/hooks/useScrollProgress.ts`, EXP-004, EXP-008; DEC-010 | Zero React renders on scroll; frame-rate-independent smoothing with `MathUtils.damp`; `refreshPriority: -1` for pins inside the progress trigger | 2 consumers; scroll end-to-end + `.pin-spacer` cleanup E2E | Reversibility assertion (scroll back, compare state); mobile address-bar resize behaviour; real-device smoothness |
| Reduced-motion hook with SSR-safe default | component (`KB-CMP`, small) | `src/hooks/usePrefersReducedMotion.ts` | `useSyncExternalStore` over `matchMedia`; server snapshot assumes reduced motion | 6 consumers | Automated test with `emulateMedia({ reducedMotion: "reduce" })` |
| Single GSAP plugin registration module | implementation pattern (`KB-PAT`, small; may merge with the next one) | `src/lib/gsap/index.ts` | Register plugins once, client-only | All GSAP consumers | Low standalone value; better documented inside a "GSAP ↔ R3F integration" pattern |
| GSAP ↔ R3F responsibility split | implementation pattern (`KB-PAT`) | EXP-003, EXP-006, EXP-007; `CLAUDE.md` rules | GSAP tweens plain values/objects inside `useGSAP`; the frame loop only applies them (`lookAt`, morph influences); kill-and-rebuild timelines for interruption | 3 consumers; rapid-switching E2E (EXP-006) | Interruption-without-jump check (no test for EXP-003); written acceptance criteria |
| Headless testing of WebGL scenes | technique (`KB-TEC`) | `tests/e2e/`, `playwright.config.ts`; DEC-011 | SwiftShader flags; "canvas not blank" PNG-size heuristic; no-WebGL simulation by patching `getContext`; console-error collector fixture | Suites green (44 passed at SPEC-001) | Document heuristic limits (false positives); flakiness data over time |
| Uniform mutation through the material ref (React Compiler `immutability` rule) | technique (`KB-TEC`, small) | EXP-005 `ParticleField.tsx`; `r3f-development` skill | Memoized uniforms object + writes via `materialRef.current.uniforms` | Lint rule enforces it | Could live inside the particles technique instead of standing alone |

## Per-experiment audit

### EXP-001 — 3D Fundamentals
- **Techniques demonstrated:** declarative scene graph; per-frame mutation through refs; material models side by side (basic / lambert / standard); directional-light shadow camera sizing; OrbitControls with damping.
- **Technologies:** three, react-three-fiber, drei.
- **Reusable patterns:** "mutate refs in `useFrame`, never state" — already a project rule; low novelty.
- **Component candidates:** none.
- **Missing validation:** GLB loading not implemented (registered limitation); real-GPU performance.
- **Exportable solutions:** none. Teaching value, not reuse value.

### EXP-002 — Materials & Lighting
- **Techniques demonstrated:** roughness × metalness calibration matrix; `MeshPhysicalMaterial` samples (clearcoat, transmission, sheen); **procedural studio environment** with `Environment` + `Lightformer` (no HDR, no CDN — KB-REJ-003); remounting `<Environment key=…>` because it captures once; shadow tuning with `shadow-bias` + `shadow-normalBias`; lighting presets as data.
- **Technologies:** three, react-three-fiber, drei.
- **Reusable patterns:** procedural environment lighting (technique candidate, shared with EXP-007); presets-as-data switching.
- **Component candidates:** none yet (Lightformer rigs differ per scene; extract only if a second identical rig appears).
- **Missing validation:** shadow acne/peter-panning criterion checked only in headless captures; "no leak when switching presets" never measured; heaviest static scene — real-GPU performance unknown; transmission sample reads almost black (open finding F-08).
- **Exportable solutions:** "Procedural environment lighting" as a **technique**, after a real-GPU check and human visual review.

### EXP-003 — Camera Animation
- **Techniques demonstrated:** **shots as data** (discriminated union `static | track | orbit`); camera rig where GSAP tweens position/target/FOV and the frame loop only calls `lookAt`; orbit by tweening an angle and deriving position; dolly vs zoom; interruptible moves (kill + start from current values); reduced motion = zero-duration moves.
- **Technologies:** three, react-three-fiber, gsap.
- **Reusable patterns:** data-driven camera choreography (part of the GSAP ↔ R3F pattern).
- **Component candidates:** `CameraRig` — needs generalisation first (hard requirement on `PerspectiveCamera`, look-at target owned internally, shot types fixed).
- **Missing validation:** no E2E coverage of the shot controls; "interrupting never jumps" not verified automatically; reduced motion not tested.
- **Exportable solutions:** "Data-driven camera shots" technique, after an interruption test.

### EXP-004 — Scroll Animation
- **Techniques demonstrated:** scroll → ref → damped frame loop; camera along a `CatmullRomCurve3` with `getPointAt`; pinned section with its own scrubbed timeline inside a progress trigger (`refreshPriority`); reveal with `opacity` not `autoAlpha` (KB-REJ-001); reduced motion = follow scroll exactly without damping.
- **Technologies:** three, react-three-fiber, gsap, scrolltrigger.
- **Reusable patterns:** the scroll pattern (cross-cutting above).
- **Component candidates:** `useScrollProgress` (already shared).
- **Missing validation:** reversibility not asserted (E2E only scrolls and checks errors/cleanup); responsive and mobile scroll behaviour not checked on a device; real-device smoothness.
- **Exportable solutions:** scroll-driven 3D pattern — strongest pattern candidate together with EXP-008.

### EXP-005 — Particles & Shaders
- **Techniques demonstrated:** `Points` + `BufferGeometry` + `ShaderMaterial` with all per-particle motion on the GPU; deterministic seeded PRNG for reproducible fields; perspective- and DPR-correct `gl_PointSize`; additive blending with `depthWrite: false`; **remount with `key` to dispose GPU buffers** when the count changes; time accumulation (`+= delta * speed`) so speed changes never jump; GLSL kept as TS strings (no loader dependency).
- **Technologies:** three, react-three-fiber, glsl.
- **Reusable patterns:** GPU particle field technique; "remount to replace buffers" (already a project rule).
- **Component candidates:** `ParticleField` — distribution function and colours are hard-coded; generalise only with a second consumer.
- **Missing validation:** "GPU memory does not grow over repeated count changes" not measured (`renderer.info.memory`); 100k particles on mobile/low-end not measured; DPR scaling only seen in headless captures.
- **Exportable solutions:** "GPU particle field with ShaderMaterial" technique, after a memory measurement and one real-GPU run.

### EXP-006 — Scene Transitions
- **Techniques demonstrated:** scene states as data; one choreographed GSAP timeline per transition (outgoing → camera/colour/light → morph → incoming); tweening `THREE.Color` channels directly; **procedural sphere→cube morph target** (projection + axis-snapped normals); first run applied instantly; kill-and-rebuild for interruption.
- **Technologies:** three, react-three-fiber, gsap.
- **Reusable patterns:** state-machine transitions with GSAP (part of the GSAP ↔ R3F pattern); procedural morph targets (technique).
- **Component candidates:** `addCubeMorphTarget` is a small, pure utility — reusable as-is for any indexed sphere geometry.
- **Missing validation:** "never a mixed state" only checked as "no console errors after rapid clicks", not by inspecting final values; morph normal artefacts judged only visually in headless; reduced motion not tested.
- **Exportable solutions:** "Procedural morph target" technique (small, self-contained).

### EXP-007 — Product Showcase
- **Techniques demonstrated:** lathe-built product from 2D profiles (no asset licence needed); glass + metal physical materials; studio lighting with Lightformer softboxes; `PresentationControls` with polar/azimuth limits and snap; `ContactShadows`; intro timeline that starts HTML copy via callback; quarter-turn rotation with `overwrite: true`; opaque liquid in transmissive glass (KB-REJ-002).
- **Technologies:** three, react-three-fiber, drei, gsap.
- **Reusable patterns:** product-presentation setup (environment + constrained controls + contact shadow); HTML ↔ 3D intro synchronisation via callback.
- **Component candidates:** none until a second product scene exists.
- **Missing validation:** the heaviest scene (two transmission passes + spot and contact shadows; 230–1100 ms/frame in SwiftShader, which is not a performance measurement) — **real-GPU and mobile performance is the main unknown**; drag rotation is pointer-only (keyboard has buttons); no E2E of the controls.
- **Exportable solutions:** "Studio product presentation" technique only after performance is measured; until then a research-level candidate.

### EXP-008 — Cinematic Storytelling
- **Techniques demonstrated:** scroll chapters with keyframe sampling (`sampleKeyframes`: segment index + local `t`); separate camera and look-at curves; sky, fog, sun colour/angle/intensity and stars interpolated per frame; **instanced field (70 monoliths, one draw call)** filled with `setMatrixAt` + bounding-sphere recompute; narrative readable from HTML alone.
- **Technologies:** three, react-three-fiber, drei, gsap, scrolltrigger.
- **Reusable patterns:** keyframed scene mood driven by a 0..1 progress (works with any progress source, not only scroll); dual-curve camera; instancing for repeated static props.
- **Component candidates:** none; `sampleKeyframes` is a small pure function worth documenting inside the technique.
- **Missing validation:** the draw-call claim is by construction, never read from `renderer.info`; text contrast over the light sky not measured (open finding F-09); chapter ↔ scene sync in both directions not asserted.
- **Exportable solutions:** "Keyframed scene mood from progress" technique; feeds the scroll pattern.

## Prioritised candidates
Ranked by reuse value × closeness to `tested`. Proposed IDs are reserved suggestions, not entries.

| # | Candidate | Proposed ID | Kind | Status if documented now | Cheapest next evidence |
|---|---|---|---|---|---|
| 1 | Resilient R3F canvas | KB-CMP-001 | component | implemented | Write acceptance criteria; add an error/retry E2E; `visual-qa` solution report → `tested` |
| 2 | Scroll → ref → damped frame loop | KB-PAT-001 | implementation pattern | implemented | Reversibility E2E; one real phone run with `?stats` |
| 3 | GSAP ↔ R3F integration (ownership split, interruptible timelines, data-driven shots/states) | KB-PAT-002 | implementation pattern | implemented | EXP-003 interruption E2E; reduced-motion E2E |
| 4 | Headless testing of WebGL scenes | KB-TEC-001 | technique | implemented | Document known false positives of the PNG heuristic |
| 5 | GPU particle field with ShaderMaterial | KB-TEC-002 | technique | implemented | `renderer.info.memory` before/after 20 count changes; real-GPU FPS at 100k |
| 6 | Procedural environment lighting (Lightformer) | KB-TEC-003 | technique | implemented | Human visual review; real-GPU FPS for EXP-002/007 |
| 7 | Keyframed scene mood from progress + instancing | KB-TEC-004 | technique | implemented | Read draw calls from `renderer.info`; contrast measurement |
| 8 | Procedural morph target | KB-TEC-005 | technique | implemented | Visual review of normals at several angles |
| 9 | Reduced-motion hook | KB-CMP-002 | component | implemented | `emulateMedia` E2E |

## Gaps that block every promotion
1. **No real-GPU performance data** for any scene → a `KB-PERF` record per heavy scene (EXP-002, EXP-005 at 100k, EXP-007) on at least one desktop GPU and one phone.
2. **No human visual review** recorded.
3. **No reduced-motion tests** although 6 experiments implement it.
4. **No memory/disposal measurement** (`renderer.info.memory` after navigation and remounts).
5. **Compatibility = Chromium only** (no Firefox/WebKit, no real Safari iOS).

## Export readiness
**No packages prepared.** No candidate meets the minimum status of its package type (`docs/export/export-standard.md`). The first realistic package is candidate #1 (component, requires `tested`).

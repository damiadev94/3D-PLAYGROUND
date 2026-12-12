# 3D Experience Playground — project instructions

## Identity
An isolated, self-contained technical and creative lab to build, compare and validate techniques for 3D web experiences. It is **not** a commercial site. It has no dependencies on other repositories and does not know who consumes its knowledge; it never modifies anything outside this repository.

## Goal
Experiment with and validate techniques (rendering, materials, camera, motion, scroll, shaders) and turn them into documented, evidence-backed knowledge that any project can reuse through exportable packages.

## Architecture (what lives where)
| Path | Responsibility |
|---|---|
| `src/data/experiments.ts` | **Single source of truth** for experiments (metadata, status, criteria). Index, shells and E2E tests read from it. |
| `src/app/experiments/<slug>/` | One self-contained experiment: `page.tsx` (server, metadata + shell), client components, scene data, CSS module. Owns its own visuals. |
| `src/components/canvas/` | `ExperimentCanvas` (client-only Canvas, WebGL fallback, error boundary, Suspense, `?stats`). Every scene goes through it. |
| `src/components/layout/` | `ExperimentShell`: neutral back link + info panel. Imposes no aesthetic. |
| `src/components/ui/` | Index UI and HTML control primitives (`ControlPanel`, `OptionGroup`, `RangeControl`). |
| `src/hooks/` | Shared hooks with ≥2 real consumers (`useScrollProgress`, `usePrefersReducedMotion`, `useWebGLSupport`). |
| `src/lib/gsap/` | The only place GSAP plugins are registered. Always import `gsap`, `ScrollTrigger`, `useGSAP` from `@/lib/gsap`. |
| `src/lib/three/` | Low-level Three.js utilities. |
| `docs/` | Architecture, standards, decisions, evaluations. Details live there, not here. |
| `docs/knowledge-base/` | Reusable knowledge with a reliability status: research, techniques, patterns, components, validated solutions, performance, compatibility, rejected approaches. Entry point: its `README.md`. |
| `docs/export/` | Standard, protocol, registry and templates for self-contained export packages. |
| `tests/e2e/` | Playwright suites. |

Shared folders (`src/scenes/*`, `public/models` …) are created **only when there is a real second consumer**. See `docs/decisions/decision-register.md`.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript 6 (strict) · Three.js · React Three Fiber 9 · drei · GSAP 3 + ScrollTrigger + @gsap/react · Playwright · ESLint 9. Versions and rationale: `docs/architecture/technical-stack.md`. Package manager: **npm** (pnpm not available, see DEC-002).

Responsibilities — never implement one concern in two tools:
- **R3F**: scene composition, lifecycle, frame loop.
- **Three.js**: low-level objects/math when R3F/drei don't cover it.
- **GSAP**: timelines, sequences, transitions (it tweens values; it does not render).
- **ScrollTrigger**: scroll ↔ progress/timeline mapping only.

## Development rules
- TypeScript strict, no `any`. Comments in English.
- Modular components, clear separation: data (`*.ts`) / scene (`*Scene.tsx`) / HTML UI.
- No new dependency without an entry in the decision register.
- No premature abstraction: extract to shared folders at the second real consumer.
- Do not modify another experiment to make yours work. Shared changes must keep all experiments passing.
- Naming: experiment folders `NN-kebab-name`, ids `EXP-NNN` (never reused), components PascalCase, CSS modules per experiment.

## Three.js / R3F rules
- Never `setState` inside `useFrame`. Mutate objects through refs.
- Do not mutate values returned by hooks (`useMemo`, props) — the `react-hooks/immutability` lint rule fails. Mutate via refs (e.g. `materialRef.current.uniforms`).
- Declare geometries/materials in JSX so R3F disposes them; anything created imperatively must be disposed in a cleanup.
- Remount (`key`) to replace GPU buffers instead of mutating their size.
- Memoize heavy data (`useMemo`) and keep constants at module scope (read-only only).
- Use Suspense for async assets; load models/textures through drei loaders.
- Clamp DPR (`ExperimentCanvas` defaults to `[1, 2]`); enable shadows only where they add value.

## Animation rules
- GSAP lives inside `useGSAP` (auto-revert on unmount). Kill or overwrite previous timelines before starting new ones.
- ScrollTrigger only via `@/lib/gsap`; pins inside a scroll-progress trigger need `refreshPriority` ordering (see `useScrollProgress`).
- Scroll → ref → `useFrame` (damped). Never scroll → React state.
- Respect `prefers-reduced-motion` (`usePrefersReducedMotion` or `gsap.matchMedia`).
- Check responsive behaviour of every scroll experience.

## Work process
1. Understand the goal. 2. Identify the affected experiment (registry). 3. Read relevant docs/skills **and search the Knowledge Base**. 4. Define the solution. 5. Identify risks. 6. Implement. 7. Validate. 8. Document (registry, experiment README, decision register, evaluation report, Knowledge Base entry when there is reuse value).

**Architectural changes** (shared components, new dependency, folder structure, registry shape): present the proposal and wait for approval.

## Mandatory validation
Before calling anything done:
```bash
npm run lint && npm run typecheck && npm run build && npm run test:e2e
```
Then check in a browser (or `VISUAL_CAPTURE=1 npx playwright test visual-capture --project=desktop-chromium`), review console errors, check the visual result, and document open issues. Compiling is not validation. State explicitly which validation levels ran (static / build / functional / visual / performance) — see `docs/evaluations/evaluation-standard.md`.

## Knowledge management
Index and how-tos: `docs/knowledge-base/README.md`. Evaluation and promotion rules: `docs/evaluations/evaluation-standard.md` (Part B). Export: `docs/export/`.

All agents must:
1. **Search the Knowledge Base before researching** a technique again (`grep -rl` by technology, origin or keyword; check `rejected-approaches/`).
2. **Read the status** of every entry they rely on: `experimental · implemented · tested · validated · deprecated · rejected`.
3. **Never treat `experimental`/`implemented` knowledge as validated**, and never present a demo as proof of production readiness.
4. **Record relevant results** (measurements, failures, compatibility findings) in the right entry or a new one.
5. **Document new knowledge when it has reuse value**, using the templates in `docs/knowledge-base/templates/`; update the README index.
6. Respect the evaluation criteria: state whether evidence is automated, visual or a real measurement; SwiftShader is not performance evidence.
7. **Prepare export packages only when asked**, following `docs/export/export-protocol.md`. `validated`, `deprecated`, `rejected` and export approval are human decisions.
8. Keep knowledge generic: no references to specific external projects, repositories or consumers.

Knowledge statuses are independent from experiment statuses (`planned / in-development / validated`): see DEC-014.

## Agents (`.claude/agents/`)
| Agent | Use when | Hands off to |
|---|---|---|
| `3d-experience-architect` | A new experiment or a structural change needs a scene/camera/perf plan. Writes specs in `docs/`, not code. | scene-developer, motion-engineer |
| `scene-developer` | Implementing R3F scenes, geometry, materials, lights, assets, shaders. | motion-engineer, visual-qa |
| `motion-engineer` | GSAP timelines, ScrollTrigger, camera animation, HTML↔WebGL sync, cleanup. | visual-qa |
| `visual-qa` | Auditing an experiment. Produces a report in `docs/evaluations/reports/`; does not change code. | back to the implementer |

## Skills (`.claude/skills/`)
| Skill | Load when |
|---|---|
| `threejs-fundamentals` | Scene graph, cameras, lights, shadows, textures, environment decisions. |
| `r3f-development` | Writing/reviewing any R3F component, hooks, events, resource management. |
| `motion-design` | Any GSAP timeline, easing, transition or object/camera animation. |
| `scroll-experiences` | Anything driven by scroll (ScrollTrigger, pinning, scrubbing). |
| `shader-development` | ShaderMaterial, GLSL, uniforms, particles. |
| `3d-asset-pipeline` | Importing GLB/GLTF, textures, compression, licensing. |
| `visual-qa` | Auditing scenes and writing evaluation reports. |

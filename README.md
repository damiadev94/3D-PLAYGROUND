# 3D Experience Playground

Technical and creative lab to build, compare and validate techniques for 3D web experiences.
Next.js 16 · React 19 · Three.js · React Three Fiber · drei · GSAP + ScrollTrigger · Playwright.

## Quick start
```bash
npm install
npm run dev            # http://localhost:3000
```

## Scripts
| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint (Next, React Compiler hooks rules, a11y, TS) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:e2e:install` | Download Playwright Chromium (first time only) |
| `npm run test:e2e` | Playwright against the production build (run `build` first) |
| `npm run validate` | lint → typecheck → build → e2e |

Screenshots for visual review: `VISUAL_CAPTURE=1 npx playwright test visual-capture --project=desktop-chromium` → `test-results/visual/` (PowerShell: `$env:VISUAL_CAPTURE=1; npx playwright test visual-capture --project=desktop-chromium`).
FPS panel: append `?stats` to any experiment URL.

## Experiments
| ID | Route | Focus |
|---|---|---|
| EXP-001 | `/experiments/01-3d-fundamentals` | Scene, camera, materials, lights, OrbitControls |
| EXP-002 | `/experiments/02-materials-lighting` | PBR grid, physical materials, procedural env, shadows |
| EXP-003 | `/experiments/03-camera-animation` | Dolly vs zoom, tracking, orbit, POIs (GSAP) |
| EXP-004 | `/experiments/04-scroll-animation` | ScrollTrigger progress, pinning, HTML/WebGL sync |
| EXP-005 | `/experiments/05-particles-shaders` | Points + ShaderMaterial, GPU motion |
| EXP-006 | `/experiments/06-scene-transitions` | GSAP-orchestrated state transitions, morph targets |
| EXP-007 | `/experiments/07-product-showcase` | Studio product, glass/metal, intro + HTML copy |
| EXP-008 | `/experiments/08-cinematic-storytelling` | Scroll chapters, day cycle, instancing |

The registry lives in `src/data/experiments.ts`.

## Documentation
- Working rules for Claude Code: [`CLAUDE.md`](CLAUDE.md)
- Architecture: [`docs/architecture/`](docs/architecture/) · Standards: [`docs/standards/`](docs/standards/)
- Decisions: [`docs/decisions/decision-register.md`](docs/decisions/decision-register.md)
- Evaluation: [`docs/evaluations/`](docs/evaluations/)
- Knowledge Base (reusable techniques, patterns, components, rejected approaches): [`docs/knowledge-base/`](docs/knowledge-base/)
- Knowledge export (standard, protocol, registry): [`docs/export/`](docs/export/)
- Original spec: [`docs/specs/SPEC-001.md`](docs/specs/SPEC-001.md)

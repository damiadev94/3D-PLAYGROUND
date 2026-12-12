# SPEC-001 setup audit — 2026-12-11

- **Scope:** initial infrastructure, 8 baseline experiments, Claude Code agents/skills, docs.
- **Environment:** Windows 11, Node 24.21.0, npm 11.19.0, Playwright 1.66.0 Chromium (headless, SwiftShader software WebGL). No real-GPU run.

## Validation levels
| Level | Result | Evidence |
|---|---|---|
| Static | passed | `npm run lint` 0 problems · `npm run typecheck` 0 errors |
| Build | passed | `next build` (Turbopack): 11 static routes |
| Functional | passed | `npm run test:e2e`: 44 passed, 9 skipped (opt-in visual capture). 3 consecutive full runs green after fixes. |
| Visual | passed (headless capture, reviewed) | `VISUAL_CAPTURE=1` screenshots of index + 8 experiments reviewed at 1280×720 |
| Performance | **not verified** | Only software rendering available. Frame intervals measured on SwiftShader: EXP-001 ~33 ms, EXP-002 ~100 ms, EXP-007 230–1100 ms. Not representative of GPU hardware. |

## Functional coverage
Index lists registry; navigation index ↔ 8 experiments (desktop + mobile emulation); 404 route; skip link; each canvas reaches ready with a non-blank image and no console errors; no-WebGL fallback on all 8 routes; scroll experiments scroll end-to-end and leave no `.pin-spacer` after navigation; controls in EXP-002/005/006.

## Findings during the audit
| ID | Severity | Finding | Resolution |
|---|---|---|---|
| F-01 | major | Scroll reveals used `autoAlpha` → unread chapters had `visibility:hidden` and disappeared from the accessibility tree (caught by fallback test). | Fixed: tween `opacity` (EXP-004/007/008); rule added to `scroll-experiences` skill. |
| F-02 | major | EXP-002 framing cut the top row of spheres under the info panel. | Fixed: camera/target re-centred. |
| F-03 | major | EXP-007 liquid invisible through glass (transmissive objects don't see each other); bottle read as ceramic. | Fixed: opaque liquid; note added to `threejs-fundamentals/materials.md`. |
| F-04 | major | EXP-008 showed no text on load (chapter I below the fold and starting at opacity 0). | Fixed: centred chapter copy, first chapter excluded from reveal. |
| F-05 | minor | `react-hooks/immutability` forbids mutating memoized uniforms in `useFrame`. | Fixed in EXP-005; pattern documented in `r3f-development`. |
| F-06 | minor | E2E flakiness from SwiftShader frame starvation (screenshot/click actionability waits). | Infra: 4 workers, 15 s expect timeout, 30 s canvas poll. Root cause measured, documented in `playwright.config.ts`. |
| F-07 | minor | Test selector `"5k"` matched `"25k"`. | Fixed (`exact: true`). |
| F-08 | note | EXP-002 transmission sample reads nearly black on dark backdrop. | Open — registered limitation. |
| F-09 | note | EXP-008 white text over light sky: contrast not measured. | Open — registered limitation. |
| F-10 | note | EXP-007 and EXP-002 are the heaviest scenes; real-GPU/mobile performance unknown. | Open — needs a device run with `?stats`. |

## Recommended status
All experiments remain **in-development**: functional and headless-visual levels pass, performance is not verified and no human visual review has happened yet.

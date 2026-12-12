# Coding standards

## Language and types
- TypeScript strict + `noUncheckedIndexedAccess`; no `any` (lint error). Prefer `satisfies` for typed constant data.
- `import type` for type-only imports (lint enforced).
- Comments and identifiers in English. Descriptive names, no cryptic abbreviations (`delta`, `index`, `progress`, not `d`, `i`, `p` — short names allowed only in tight math).

## Files and naming
| Item | Convention |
|---|---|
| Experiment folder | `NN-kebab-name` (= registry slug) |
| Experiment id | `EXP-NNN`, never reused |
| Components | `PascalCase.tsx`, one main export |
| Data / helpers | `camelCase.ts` |
| CSS | `name.module.css`, per component or experiment |
| Hooks | `useSomething.ts` in `src/hooks` (shared) or local file (single consumer) |

## React
- Server components by default; `"use client"` only where hooks, events or WebGL are needed.
- Business/scene data out of components (`*.ts` data files).
- State lives as low as possible; continuous values (scroll, time, pointer) live in refs.
- Effects never set state synchronously; read external state with `useSyncExternalStore`.

## Errors
- Never swallow exceptions. Throw with context (`throw new Error("Scene X: ... not mounted")`) or log with a `[scope]` prefix and recover visibly.
- 3D failures are caught by `SceneErrorBoundary`; route failures by `experiments/error.tsx`.

## 3D / animation
See `CLAUDE.md` (Three.js/R3F and animation rules) and the `r3f-development` / `motion-design` skills.

## Validation
`npm run lint && npm run typecheck && npm run build && npm run test:e2e` before considering work done.

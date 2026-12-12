# EXP-006 — Scene Transitions

Registry entry: `src/data/experiments.ts` (slug `06-scene-transitions`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- sceneStates.ts — state data
- morph.ts — procedural sphere→cube morph target
- TransitionsScene.tsx — GSAP choreography

## Implementation notes

Morph setup effect is declared before `useGSAP` so influences exist on first run.

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

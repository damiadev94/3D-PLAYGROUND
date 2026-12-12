# EXP-001 — 3D Fundamentals

Registry entry: `src/data/experiments.ts` (slug `01-3d-fundamentals`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- FundamentalsExperiment.tsx — canvas, lights, primitives, OrbitControls

## Implementation notes

Rotation mutates refs in `useFrame`; no state per frame. GLB loading pending a licensed asset.

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

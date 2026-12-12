# EXP-002 — Materials & Lighting

Registry entry: `src/data/experiments.ts` (slug `02-materials-lighting`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- lightingPresets.ts — preset data
- MaterialsLightingExperiment.tsx — PBR grid, physical samples, lighting, controls

## Implementation notes

`<Environment>` with Lightformer children is keyed by preset because it captures once.

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

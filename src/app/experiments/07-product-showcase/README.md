# EXP-007 — Product Showcase

Registry entry: `src/data/experiments.ts` (slug `07-product-showcase`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- colorways.ts — colourway data
- ProductModel.tsx — lathe-built bottle
- ProductScene.tsx — studio env, intro timeline, PresentationControls, quarter turns
- ProductShowcaseExperiment.tsx — HTML copy + controls

## Implementation notes

HTML copy animates in when the 3D intro starts (`onIntroStart`); without WebGL it stays visible. Transmission adds a render pass.

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

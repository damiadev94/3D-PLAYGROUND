# EXP-004 — Scroll Animation

Registry entry: `src/data/experiments.ts` (slug `04-scroll-animation`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- ScrollScene.tsx — damped camera path and sculpture driven by progress ref
- ScrollAnimationExperiment.tsx — story sections, reveals, pinned section

## Implementation notes

Progress trigger uses `refreshPriority: -1` so it is measured after the pinned section's spacer.

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

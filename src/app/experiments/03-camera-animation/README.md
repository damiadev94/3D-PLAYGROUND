# EXP-003 — Camera Animation

Registry entry: `src/data/experiments.ts` (slug `03-camera-animation`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- shots.ts — shot definitions as data
- CameraRig.tsx — GSAP tweens position/target/fov; frame loop applies lookAt
- CameraAnimationExperiment.tsx — set + controls

## Implementation notes

New shots kill the running timeline and start from current values (interruptible).

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

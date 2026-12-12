# EXP-008 — Cinematic Storytelling

Registry entry: `src/data/experiments.ts` (slug `08-cinematic-storytelling`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- chapters.ts — copy + lighting keyframes
- StoryScene.tsx — camera/look curves, day cycle, instanced monoliths, stars, beacon
- CinematicStorytellingExperiment.tsx — chapters, progress bar

## Implementation notes

Reuses `useScrollProgress`. 70 monoliths render in a single draw call.

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

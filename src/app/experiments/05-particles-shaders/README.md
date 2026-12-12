# EXP-005 — Particles & Shaders

Registry entry: `src/data/experiments.ts` (slug `05-particles-shaders`). Objective, criteria and status live there.

## Files

- page.tsx — metadata + shell (server)
- shaders.ts — vertex/fragment GLSL
- ParticleField.tsx — seeded attributes, ShaderMaterial, uniforms via material ref
- ParticlesShadersExperiment.tsx — controls

## Implementation notes

Uniforms are mutated through the material ref (React Compiler `immutability` rule).

## Results log

| Date | Change | Observation | Validation levels |
|---|---|---|---|
| 2026-12-11 | Initial functional demo (SPEC-001) | See docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md | static ✔ · build ✔ · functional ✔ (E2E) · visual: headless capture reviewed, human review pending · performance: not verified |

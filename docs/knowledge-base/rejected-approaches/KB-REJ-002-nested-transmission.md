---
id: KB-REJ-002
name: Transmissive object seen through another transmissive object
kind: rejected-approach
status: rejected
categories: [materials, rendering]
technologies: [three, react-three-fiber]
origin: [EXP-007]
created: 2026-12-12
updated: 2026-12-12
replaced-by: Opaque (non-transmissive) inner object with a physical material
evidence: [docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md]
---

# KB-REJ-002 — Transmissive object seen through another transmissive object

## Original problem
Render a glass container holding a coloured, glass-like liquid (product visualisation).

## Approach tried
Both the glass shell and the liquid used `MeshPhysicalMaterial` with `transmission > 0`.

## Why it was rejected
In Three.js (r187 tested) the transmission pass renders **opaque objects only** into the buffer that transmissive materials sample. A transmissive object behind another transmissive object is therefore not visible through it.

## Problems found
- Finding F-03 (major) in the SPEC-001 setup audit: the liquid was invisible through the glass and the bottle read as ceramic.
- Each transmissive material also adds a render pass (cost visible even in software rendering).

## What was used instead
Opaque liquid (`meshPhysicalMaterial` without transmission, slight clearcoat and emissive) inside a transmissive shell; colour is reinforced through the shell's `attenuationColor`. Note recorded in `threejs-fundamentals/materials.md`.

## Reconsider when
- A future Three.js version renders transmissive objects into the transmission buffer (check the release notes for `transmission` / `transmissionRenderTarget`).
- A custom approach is acceptable: drei `MeshTransmissionMaterial` with its own buffer, or a manual render-target pass (higher cost, needs its own evaluation).

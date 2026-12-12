---
id: KB-REJ-003
name: Environment presets downloaded from a CDN at runtime
kind: rejected-approach
status: rejected
categories: [lighting, assets, loading]
technologies: [drei]
origin: [EXP-002, EXP-007]
created: 2026-12-12
updated: 2026-12-12
replaced-by: Procedural environment built with drei Environment + Lightformer children
evidence: [docs/decisions/decision-register.md]
---

# KB-REJ-003 — Environment presets downloaded from a CDN at runtime

## Original problem
Provide image-based lighting and reflections for PBR materials without licensed HDR files.

## Approach evaluated
drei `<Environment preset="studio" />` (and other presets). The preset HDR files are fetched at runtime from an external CDN.

## Why it was rejected
A runtime dependency on a third-party host: the scene's lighting breaks offline, behind restrictive networks or if the host changes, and asset provenance is not recorded locally. Recorded as DEC-008.

## Problems found
No failure was observed; the rejection is a design constraint (self-contained, licence-traceable scenes), not a measured defect.

## What was used instead
`<Environment>` with `<Lightformer>` children (rect / circle softboxes) rendered once into the environment map: local, licence-free, tunable per scene. When the Lightformer set changes (e.g. switching presets), the `<Environment>` is remounted with a `key` because it captures once.

## Reconsider when
Photographic reflections are required: use a **self-hosted** `.hdr`/`.exr` (≤ 1k for most scenes) with a recorded licence, loaded via `<Environment files=… />`, rather than the CDN presets.

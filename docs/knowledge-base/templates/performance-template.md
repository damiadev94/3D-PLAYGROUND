---
id: KB-PERF-NNN
name: <Scene / technique> on <device>
kind: performance
status: implemented        # a performance record documents a measurement; it is not promoted
categories: [performance]
technologies: []
origin: [EXP-NNN]
created: YYYY-MM-DD
updated: YYYY-MM-DD
commit: <git short hash measured>
---

# <KB-ID> — <Name>

> A measurement under the conditions below. It is **not** a universal benchmark.

## Test conditions
| Field | Value |
|---|---|
| Hardware (model) | |
| CPU | |
| GPU (+ driver if known) | |
| OS | |
| Browser + version | |
| Viewport / resolution | |
| DPR (device) / DPR (canvas clamp) | |
| Power state (battery / plugged, thermal) | |
| Scene / route + query | e.g. `/experiments/NN-slug?stats` |
| Rendering configuration | shadows, map sizes, transmission, particle count, antialias… |
| Build | production (`next start`) / dev |
| Duration of the run | |

## Procedure
Exact steps (what was interacted with, how long, warm-up).

## Results
| Metric | Idle | Interaction / scroll | Method |
|---|---|---|---|
| FPS (avg / min) | | | `?stats`, Performance panel |
| Frame time (ms) | | | |
| Draw calls | | | `renderer.info.render.calls` |
| Triangles | | | `renderer.info.render.triangles` |
| Geometries / textures in memory | | | `renderer.info.memory` |
| JS heap | | | DevTools |
| Load (LCP, transferred size) | | | Network / Lighthouse |

Write "not measured" for any metric not taken.

## Observations
Spikes, throttling, visual degradation, differences between runs.

## Conclusion
What this tells us **for this device class only**, and which follow-up measurements would generalise it.

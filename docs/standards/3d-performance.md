# 3D performance criteria

Budgets depend on the experience type and target device. The numbers below are **starting points for discussion**, not universal pass/fail thresholds; every experiment states its own target in its validation criteria.

## Device classes
| Class | Example | Target |
|---|---|---|
| High | Desktop with discrete GPU | 60 fps (or display refresh) sustained |
| Mid | Recent laptop iGPU, flagship phone | 60 fps typical, ≥ 45 fps under interaction |
| Low | Older/mid-range phones | ≥ 30 fps stable; degrade features before frame rate |

## Dimensions
| Dimension | Guidance | How to measure |
|---|---|---|
| FPS / frame time | Stable > high-but-spiky. Check idle and during interaction/scroll. | `?stats`, Chrome Performance panel |
| Draw calls | Typical scenes < 100; use instancing/merging for repeated objects (EXP-008: 70 monoliths = 1 call). | `renderer.info.render.calls` |
| Geometry | Triangles proportional to screen coverage; ~< 500k on mid devices as a starting point. | `renderer.info.render.triangles` |
| Textures | Power-of-two, ≤ 2048 unless justified, KTX2 when many. GPU memory ≈ w × h × 4 × 1.33. | `renderer.info.memory.textures`, network panel |
| Memory | No growth after navigating away/back repeatedly. | `renderer.info.memory`, DevTools memory |
| Loading | Show content (HTML) immediately; 3D enhances. Preload only what the route needs. | Network panel, LCP |
| DPR | Clamp `[1, 2]` (default). Consider `[1, 1.5]` for fill-rate heavy scenes (particles, transmission). | Visual + FPS |
| Shadows | Opt-in per object; tight shadow camera; 1024 map default. Static scenes: contact/baked shadows. | Visual + FPS |
| Postprocessing | Not installed (spec §4.5). Each full-screen pass costs fill rate; justify per experiment. | — |
| Transmission | Adds a render pass per frame; limit to hero objects. | FPS |
| Lazy loading | Route-level splitting is automatic; heavy assets load inside Suspense on the route that needs them. | Bundle analysis |
| Mobile | Test touch controls, viewport resize, address-bar scroll refresh, thermal throttling over 1–2 minutes. | Real device |

## Degradation order (low-end)
1. Lower DPR → 2. smaller shadow maps / disable shadows → 3. fewer particles/instances → 4. simpler materials (physical → standard) → 5. static fallback image.

## Verification limits
Headless Playwright uses SwiftShader (CPU). It proves rendering happens, **not** performance. Performance must be verified on real hardware and reported with the device used.

# Technical stack

Versions verified against the npm registry on 2026-12-11 and pinned exactly in `package.json` (`package-lock.json` committed). Node.js 24.21.0, npm 11.19.0.

## Runtime dependencies
| Package | Version | Responsibility | Why |
|---|---|---|---|
| next | 16.5.1 | Framework, App Router, routing, build | Spec requirement; latest stable. |
| react / react-dom | 19.3.1 | UI | Latest stable within R3F 9 peer range (`>=19 <19.4`). |
| three | 0.187.0 | Low-level 3D engine | Latest stable. |
| @react-three/fiber | 9.8.2 | React renderer for Three.js, scene lifecycle, frame loop | Latest stable (v10 is alpha/beta). |
| @react-three/drei | 10.7.9 | Helpers: OrbitControls, Environment, Lightformer, PresentationControls, ContactShadows, Stats | Latest stable (v11 is alpha). |
| gsap | 3.15.1 | Timelines, transitions, ScrollTrigger | Latest stable; v4 is beta. GSAP is free for all uses including commercial (since 3.13). |
| @gsap/react | 2.1.2 | `useGSAP` hook with automatic cleanup | Official React integration. |

## Development dependencies
| Package | Version | Responsibility | Why |
|---|---|---|---|
| typescript | 6.0.3 | Type checking (strict) | TS 7.0 is latest, but `eslint-config-next@16.5.1` and `typescript-eslint@8` require `<6.1`. See DEC-003. |
| eslint | 9.39.5 | Static analysis | ESLint 10 is latest, but `eslint-plugin-react`, `jsx-a11y` and `import` (bundled in `eslint-config-next`) only declare support up to 9. 9.x is flagged end-of-life on npm. See DEC-004. |
| eslint-config-next | 16.5.1 | Next + React + a11y + React Compiler hook rules | Matches Next version. |
| @playwright/test | 1.66.0 | Browser tests and screenshots | Spec requirement. |
| @types/react, @types/react-dom, @types/three, @types/node (24.x) | pinned | Types | `@types/node` matches the Node 24 runtime. |

## Responsibility split
| Concern | Owner |
|---|---|
| Scene composition, lifecycle, frame loop | React Three Fiber |
| Low-level objects, math, custom geometry/shaders | Three.js |
| Timelines, sequences, transitions | GSAP |
| Scroll ↔ animation mapping, pinning | ScrollTrigger |
| HTML UI, layout, content | React + CSS Modules |

## Discarded alternatives
| Alternative | Reason |
|---|---|
| Tailwind CSS | Not needed: experiments own unrelated visual languages; CSS Modules have zero dependencies (spec §4.5). Can be added per decision later. |
| next/font (Google) | Downloads fonts at build time from an external service; system font stacks are enough for a lab. |
| HDR environment presets (drei `preset`) | Fetched from an external CDN at runtime; procedural `Lightformer` environments are local and licence-free. |
| Physics, postprocessing, particle libs, shader frameworks | Explicitly deferred by spec §4.5; Three.js covers the initial experiments. |
| Lenis / smooth-scroll libs | Damping in `useFrame` gives smoothness for the 3D side without hijacking native scroll. |
| pnpm | Not installed; enabling corepack modifies global tooling (DEC-002). |
| Vitest/Jest | No unit-level logic needing it yet (spec §4.4). |

# System overview

## Goal
Provide a reusable infrastructure to build 3D web experiments in isolation, compare techniques and validate them before transferring them to real projects.

## Architecture

```mermaid
flowchart TB
  subgraph Registry
    R[src/data/experiments.ts]
  end
  subgraph App["Next.js App Router"]
    I["/ (index)"]
    E["/experiments/NN-slug/page.tsx (server)"]
    X["NameExperiment.tsx (client)"]
    S["NameScene.tsx (inside Canvas)"]
  end
  subgraph Shared
    C[ExperimentCanvas]
    SH[ExperimentShell]
    UI[ControlPanel / OptionGroup / RangeControl]
    H[hooks: useScrollProgress, usePrefersReducedMotion, useWebGLSupport]
    G[lib/gsap: single plugin registration]
  end
  T[tests/e2e]

  R --> I
  R --> E
  R --> T
  E --> SH --> X
  X --> C --> S
  X --> UI
  X --> H
  S --> G
  X --> G
```

## Main components
| Component | Role |
|---|---|
| Registry (`src/data/experiments.ts`) | Typed list of experiments: id, slug, objective, technologies, status, validation criteria, limitations. Drives the index, the experiment info panel, metadata and the E2E matrix. |
| `ExperimentShell` | Server component: back link + `<details>` info panel. Neutral styling. |
| `ExperimentCanvas` | Client-only R3F Canvas with WebGL detection, HTML fallback, error boundary + retry, Suspense, DPR clamp, `?stats` FPS panel, `data-canvas-state` for tests. |
| Experiment folder | Owns its scene, data, HTML controls, CSS and README. |
| `src/app/experiments/error.tsx` | Route-level error boundary for every experiment. |

## Workflow
`architect spec → scene-developer → motion-engineer → visual-qa report → human decides status`. See `CLAUDE.md` for the agent table.

## Experiments vs shared resources
- Experiments depend on shared code; shared code never depends on an experiment.
- Shared code is extracted at the **second real consumer** (e.g. `useScrollProgress` serves EXP-004 and EXP-008).
- Experiments never import from each other. Route-level code splitting keeps each experiment's code in its own chunk.
- No mutable module-level state is shared; module constants are read-only.

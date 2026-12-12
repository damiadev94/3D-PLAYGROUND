# Experiment architecture

## Anatomy of an experiment
```
src/app/experiments/NN-slug/
├── page.tsx                 # server: metadata + ExperimentShell, reads the registry
├── NameExperiment.tsx       # client: React state, HTML controls, <ExperimentCanvas>
├── NameScene.tsx            # inside the canvas (optional split for larger scenes)
├── <data>.ts                # presets / shots / states / shaders as data
├── name.module.css          # the experiment's own visual language
└── README.md                # notes and results log
```

## Create a new experiment
1. (Optional) ask `3d-experience-architect` for a spec in `docs/architecture/experiments/EXP-NNN.md`.
2. Add an entry to `src/data/experiments.ts` with a **new, never reused** `EXP-NNN` id, `slug` = `NN-kebab-name`, `status: "planned"` or `"in-development"`, objective, description, technologies, implementation points, expected result, validation criteria.
3. Create the folder `src/app/experiments/<slug>/` with `page.tsx`:
   ```tsx
   const experiment = getExperiment("<slug>");
   export const metadata: Metadata = { title: experiment.title, description: experiment.summary };
   export default function Page() {
     return <ExperimentShell experiment={experiment}><NameExperiment /></ExperimentShell>;
   }
   ```
   `getExperiment` is typed with the registry slugs: a typo fails typecheck.
4. Build the client component around `<ExperimentCanvas label="...">`.
5. Run the validation pipeline. The E2E suites iterate the registry, so the new route is covered automatically (navigation, canvas, fallback).

## Register a route
Routes are file-based. The folder name **must equal** the registry `slug`; the navigation test fails otherwise.

## Reuse components
| Need | Use |
|---|---|
| Canvas with fallback/error/Suspense | `@/components/canvas/ExperimentCanvas` |
| HTML controls | `@/components/ui/ControlPanel` (`ControlPanel`, `OptionGroup`, `RangeControl`) |
| Scroll progress | `@/hooks/useScrollProgress` |
| Reduced motion | `@/hooks/usePrefersReducedMotion` |
| GSAP | `@/lib/gsap` |

If two experiments need the same thing that is not listed, extract it (component → `src/components/3d` or `src/scenes/<kind>`, logic → `src/lib`) and register the decision.

## Isolate scenes
- One Canvas per route; leaving the route unmounts it and R3F disposes JSX-created resources.
- Imperative resources (`new Texture`, render targets, cloned materials) need explicit `dispose()` in cleanups.
- GSAP/ScrollTrigger only inside `useGSAP` → reverted on unmount.
- No mutable module-level state; module constants are read-only.
- No imports between experiment folders.

## Document results
1. Update the experiment `README.md` results log (date, what changed, what was observed).
2. Run `visual-qa` → report in `docs/evaluations/reports/EXP-NNN-YYYY-MM-DD.md`.
3. When the human approves, set `status: "validated"` and `reportPath` in the registry.

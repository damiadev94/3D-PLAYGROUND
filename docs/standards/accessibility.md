# Accessibility criteria (minimum)

| Criterion | Requirement | Implemented by |
|---|---|---|
| HTML navigation | Every page reachable by keyboard; skip link to `#main`; back link on each experiment. | `layout.tsx`, `ExperimentShell` |
| Semantic content | One `h1` per page; real headings, lists and `<dl>` for content; text never baked into the canvas. | Index, shell, experiment copy |
| Accessible controls | Native `<button>`/`<input type="range">`, grouped in `<fieldset>` + `<legend>`, `aria-pressed` for toggles, labelled ranges with `<output>`. | `ControlPanel` primitives |
| Canvas description | Canvas container has `role="img"` and a descriptive `aria-label` per experiment. | `ExperimentCanvas` `label` prop |
| Contrast | Text over scenes uses translucent panels or text-shadow; aim for WCAG AA (4.5:1 body). Verify per experiment, especially scroll copy over changing skies. | CSS modules |
| Non-visual alternatives | Information conveyed by the scene is also in HTML (info panel, legends, chapter text). | Registry + copy |
| Reduced motion | `prefers-reduced-motion: reduce` → no travelling camera moves, scrubbed reveals disabled, transitions instant, particles slowed. | `usePrefersReducedMotion`, `gsap.matchMedia` |
| No WebGL | HTML fallback message; navigation, info panel and narrative remain. Tested in `tests/e2e/fallback.spec.ts`. | `ExperimentCanvas` |
| Errors | Scene crashes show a `role="alert"` message with Retry; route crashes show a recoverable page. | `SceneErrorBoundary`, `error.tsx` |
| Focus | Visible `:focus-visible` outline globally; whole-card links show focus on the card. | `globals.css`, `ExperimentCard` |

## Known gaps
- OrbitControls / PresentationControls are pointer-only; keyboard alternatives exist only where HTML controls were added (EXP-003, EXP-007). Evaluate per experiment.
- Contrast over animated backgrounds (EXP-004, EXP-008) is not automatically verified.

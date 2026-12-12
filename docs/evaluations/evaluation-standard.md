# Evaluation standard

This standard evaluates two different things, with two different status scales:

| Subject | Status scale | Lives in | Report template |
|---|---|---|---|
| **Experiment** (a route/demo) | `planned → in-development → validated` | `src/data/experiments.ts` | `report-template.md` |
| **Knowledge item** (technique, pattern, component, solution) | `experimental → implemented → tested → validated` (+ `deprecated`, `rejected`) | `docs/knowledge-base/` | `solution-report-template.md` |

A validated experiment does **not** make every technique inside it validated, and a validated solution does not validate the experiment it came from. Part A applies to experiments, Part B to knowledge items; the validation levels are shared.

# Part A — Experiments

An experiment moves `in-development → validated` only with a report in `docs/evaluations/reports/` that follows `report-template.md` and a human decision.

## Validation levels (always report each one)
| Level | What it proves | How |
|---|---|---|
| Static | Types and lint rules hold | `npm run lint`, `npm run typecheck` |
| Build | It compiles and prerenders | `npm run build` |
| Functional | Routes load, canvas renders, controls work, no console errors, fallback works, cleanup works | `npm run test:e2e` |
| Visual | It looks as intended | Screenshots (`VISUAL_CAPTURE=1 …`) + human review, desktop and mobile |
| Performance | It runs well on target hardware | `?stats`, DevTools, real devices |

Each level is `passed`, `failed` or `not verified` (with reason). Compiling ≠ working.

## Scoring dimensions (1–5)
| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| Visual quality | Broken / artifacts at default view | Clean, intent readable | Polished, intentional at every allowed angle |
| Technical quality | Leaks, hacks, lint suppressions | Follows CLAUDE.md rules | Exemplary, reusable patterns documented |
| Performance | Below target on high-end | Meets target on its device class | Meets target on low-end with headroom |
| Responsive | Broken on mobile | Usable on mobile | Designed for each viewport |
| Accessibility | Content locked in canvas | Meets `accessibility.md` minimum | Exceeds: keyboard alternatives for all interaction |
| Reusability | Not extractable | Patterns documented | Components/hooks extracted and used elsewhere |

**Validated** requires: all `validationCriteria` met, no critical/major findings open, functional level passed, visual level passed, performance passed or explicitly accepted as not verified by the human.

# Part B — Knowledge items (solutions)

Applies to entries in `docs/knowledge-base/` (techniques, implementation patterns, components, validated solutions). Research, performance and compatibility records are not promoted; they are evidence for other entries.

## Criteria
Each criterion is marked `met`, `not met` or `not verified` (with the reason). Do not demand metrics that cannot reasonably be measured for the item; mark them `not applicable` with a justification instead.

| Area | Criteria |
|---|---|
| Functional quality | Meets its stated goal · consistent behaviour across repeated runs · explicit error handling (no silenced failures) · correct lifecycle (mount, update, unmount, remount without leaks) |
| Technical quality | Clear architecture with one owner per value · maintainable and modular · reusable outside its origin experiment (or the adaptation needed is documented) · dependencies justified and versioned |
| Performance | FPS / frame time · draw calls · memory (no growth on remount/navigation) · resource loading · behaviour on real devices — always with the measurement context of `docs/knowledge-base/templates/performance-template.md` |
| Compatibility | Browsers · devices · resolutions / DPR · WebGL version and required extensions |
| Accessibility | Navigation · semantic content outside the canvas · operable controls (keyboard) · reduced motion · fallbacks (no WebGL, scene error) |
| Evidence | Every claim states **how** it was checked: automated test (name), visual inspection (screenshots, who reviewed), or real measurement (device + method) |

## Evidence types
| Type | Proves | Does not prove |
|---|---|---|
| Automated test (lint, typecheck, build, E2E) | Code compiles, renders, no console errors, behaviour scripted in the test | Visual quality, performance, real-device behaviour |
| Visual inspection (headless capture or browser) | What a reviewer saw, at the listed viewports | Behaviour at untested viewports or devices |
| Real measurement (`?stats`, DevTools, `renderer.info`) | Performance on that device, under those conditions | Performance on other device classes |
| Software rendering (SwiftShader) | That rendering happens | Any performance claim |

## Promotion rules
| Transition | Requires | Who decides |
|---|---|---|
| → `experimental` | Entry created from a template with question/hypothesis or intent | Any agent |
| `experimental → implemented` | Working implementation in the playground (repo path in the entry) · static + build levels passed | Implementer |
| `implemented → tested` | Acceptance criteria written in the entry · functional level passed with automated tests or a documented, repeatable manual procedure · evaluation report in `docs/evaluations/reports/` | Implementer proposes, `visual-qa` report supports, human confirms |
| `tested → validated` | All acceptance criteria met · visual level passed with **human** review · performance measured on at least one real GPU device (or explicitly waived by the human, waiver recorded in the report) · compatibility tested environments listed · limitations documented · no open critical/major findings · integration section reviewed (reusable / adapt / re-implement) | **Human only** |
| any → `deprecated` | Named replacement (`superseded-by`) and reason | Human |
| any → `rejected` | Justification and "reconsider when" conditions (`rejected-approach-template.md`) | Human (agents may propose) |

Demotion is allowed and expected when new evidence contradicts the status (e.g. a regression): record it in the entry's History table with the evidence.

`validated` does **not** mean exported: export approval is a separate human decision (`docs/export/export-protocol.md`).

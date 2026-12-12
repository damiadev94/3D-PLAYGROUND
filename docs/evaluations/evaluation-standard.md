# Evaluation standard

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

# Knowledge Base

The entry point, for people and agents, to the technical knowledge this playground produces: what was investigated, how it is implemented, how reliable it is, and what was discarded. **Check here before researching something again.**

Markdown + git only: no database, no search service. Every entry has YAML front matter, so plain `grep` is the search engine.

## Content classification
| Folder | Kind | ID prefix | Template | Holds |
|---|---|---|---|---|
| `research/` | research | `KB-RES` | `templates/research-template.md` | Open investigations: question, hypothesis, sources, results. Not validated. |
| `techniques/` | technique | `KB-TEC` | `templates/solution-template.md` | How to implement a capability (camera choreography, scroll-driven animation…). A component is not required. |
| `implementation-patterns/` | implementation-pattern | `KB-PAT` | `templates/solution-template.md` | Architecture patterns and procedures (GSAP ↔ R3F integration, resource lifecycle…). |
| `components/` | component | `KB-CMP` | `templates/component-template.md` | Reusable components with API, props, dependencies, limitations. |
| `validated-solutions/` | validated-solution | `KB-SOL` | `templates/solution-template.md` | Complete solutions that passed validation. The most reliable section. |
| `performance/` | performance | `KB-PERF` | `templates/performance-template.md` | Measurements with full context (device, GPU, browser, DPR…). Never universal benchmarks. |
| `compatibility/` | compatibility | `KB-COMP` | `templates/compatibility-template.md` | Browser / device / GPU / version behaviour. |
| `rejected-approaches/` | rejected-approach | `KB-REJ` | `templates/rejected-approach-template.md` | Discarded approaches, why, and when to reconsider. |

Folders are created with their first entry (no empty folders). File name: `<KB-ID>-<kebab-name>.md`. IDs are sequential per prefix and **never reused**. Experiment IDs (`EXP-NNN`) remain the identifiers of demos; KB IDs identify knowledge.

## Knowledge statuses
```mermaid
stateDiagram-v2
  [*] --> experimental
  experimental --> implemented: working code + static/build pass
  implemented --> tested: acceptance criteria + functional evidence + report
  tested --> validated: all criteria + human visual review + real-GPU perf (or waiver) + HUMAN decision
  experimental --> rejected
  implemented --> rejected
  tested --> rejected
  implemented --> deprecated
  tested --> deprecated
  validated --> deprecated: replacement named
```

| Status | Meaning | Use it as… |
|---|---|---|
| `experimental` | Being investigated; may be incomplete or a hypothesis. | Input for research only. Never a production reference. |
| `implemented` | A working implementation exists in the playground; not sufficiently evaluated. | A starting point that needs its own evaluation. |
| `tested` | Passed defined functional and technical tests; limitations may be pending. | A reference with the listed caveats. |
| `validated` | Met its acceptance criteria with documented evidence. | A reliable reference **within its declared scope and conditions**. |
| `deprecated` | Replaced or no longer recommended. | Follow `superseded-by`. |
| `rejected` | Evaluated and discarded, with justification. | A warning: read "Reconsider when". |

Full promotion rules and evidence requirements: [`../evaluations/evaluation-standard.md`](../evaluations/evaluation-standard.md), Part B.
These statuses are **not** the experiment statuses (`planned / in-development / validated` in `src/data/experiments.ts`): an experiment can be validated while techniques inside it are only `implemented`.

## Index
Update this table whenever an entry is created or changes status.

| ID | Name | Kind | Status | Technologies | Problem area | Origin |
|---|---|---|---|---|---|---|
| [KB-RES-001](research/KB-RES-001-cursor-refraction-lens.md) | Cursor-following refraction lens over web content | research | experimental | three, react-three-fiber, drei, glsl | rendering, shaders, interaction | EXP-009 |
| [KB-TEC-001](techniques/KB-TEC-001-screen-space-refraction-lens.md) | Screen-space refraction lens (cursor-following) | technique | implemented | three, react-three-fiber, drei, glsl | rendering, shaders, interaction | EXP-009 |
| [KB-REJ-001](rejected-approaches/KB-REJ-001-autoalpha-scroll-reveals.md) | autoAlpha for scroll-revealed text | rejected-approach | rejected | gsap, scrolltrigger | scroll, accessibility | EXP-004, EXP-007, EXP-008 |
| [KB-REJ-002](rejected-approaches/KB-REJ-002-nested-transmission.md) | Transmissive object seen through another transmissive object | rejected-approach | rejected | three, react-three-fiber | materials, rendering | EXP-007 |
| [KB-REJ-003](rejected-approaches/KB-REJ-003-cdn-hdr-presets.md) | Environment presets downloaded from a CDN at runtime | rejected-approach | rejected | drei | lighting, assets | EXP-002, EXP-007 |

Candidates identified but not yet documented as entries: [`initial-knowledge-audit.md`](initial-knowledge-audit.md).

## How to search
```bash
# By status
grep -rl "^status: validated" docs/knowledge-base
# By technology
grep -rl "^technologies:.*scrolltrigger" docs/knowledge-base
# By origin experiment
grep -rl "^origin:.*EXP-004" docs/knowledge-base
# By problem / functionality (free text)
grep -ril "pinning" docs/knowledge-base
# By implementation type
ls docs/knowledge-base/components docs/knowledge-base/implementation-patterns
```
Ignore matches inside `templates/`.

## How to…
**Document a research.** Copy `templates/research-template.md` to `research/KB-RES-NNN-<name>.md`, status `experimental`. List the KB entries you checked first. When it concludes, either create a technique/pattern entry (and set `outcome: promoted-to:<ID>`) or a `rejected-approaches/` entry.

**Register a component.** Only for code that is implemented and has (or is designed for) more than one consumer. Copy `templates/component-template.md` to `components/KB-CMP-NNN-<name>.md`, fill API/props/dependencies/limitations, set `source:` to its repo path.

**Document a technique or pattern.** Copy `templates/solution-template.md`; set `kind`. Write acceptance criteria even at `implemented`, so it can later be tested against them.

**Promote an entry.** Gather the evidence required by the evaluation standard (Part B) → ask `visual-qa` for a report using `../evaluations/solution-report-template.md` → update `status`, `evidence`, `updated` and the History table → update this index. `validated`, `deprecated` and `rejected` need a human decision.

**Record a measurement.** `templates/performance-template.md` → `performance/`. Link its ID from the entries it supports.

**Prepare an export.** Follow [`../export/export-protocol.md`](../export/export-protocol.md). Export approval is a human decision and is independent of `validated`.

# Export standard

What a knowledge package must contain to be reusable **outside** this playground, by any consumer, without access to this repository or to previous conversations.

## Principles
A package:
1. Is **self-contained**: everything needed to understand, evaluate and reproduce it is inside the package folder.
2. Has a **stable ID** and a **semantic version**.
3. Declares its **knowledge status** (from the Knowledge Base) and its **export status** (from the registry) — they are different things.
4. Declares dependencies, requirements, compatibility, limitations and references.
5. Does **not** reference playground paths (`src/…`, `docs/…`, `@/…` imports). Code excerpts use package-relative files or are rewritten without playground-only imports.
6. Does **not** assume a destination: no consumer names, directory layouts, agents or conventions of any specific project.
7. Does **not** require internet access to be understood: external links are references, never the only explanation.
8. Contains **no** credentials, personal data, local configuration, absolute paths or unnecessary dependencies.
9. Records **provenance and licence** of all code and assets it includes.

## Identification and versioning
| Field | Rule |
|---|---|
| Package ID | Same as the source Knowledge Base item (`KB-TEC-001`, `KB-CMP-002`, …). One package per item. |
| Folder | `docs/export/packages/<KB-ID>-<kebab-name>/` |
| Version | SemVer `MAJOR.MINOR.PATCH`. MAJOR = breaking change to API/procedure; MINOR = new capability or evidence; PATCH = documentation fixes. |
| Previous versions | Kept in git history; the registry keeps one row per version and marks old ones `Superseded`. |

## Package types and required files
`●` required · `○` when applicable · `–` not used.

| File | Technique | Implementation pattern | Component | Validated solution | Research | Performance report |
|---|---|---|---|---|---|---|
| `README.md` | ● | ● | ● | ● | ● | ● |
| `metadata.md` | ● | ● | ● | ● | ● | ● |
| `solution.md` | ● | ● | ○ | ● | – | – |
| `implementation.md` | ● | ● | ● | ● | ○ | – |
| `component-api.md` | – | – | ● | ○ | – | – |
| `integration-guide.md` | ● | ● | ● | ● | – | – |
| `validation-report.md` | ○ | ● | ● | ● | – | – |
| `research-report.md` | – | – | – | – | ● | – |
| `benchmark-report.md` | – | – | – | ○ | – | ● |
| `references.md` | ● | ● | ● | ● | ● | ● |
| `src/` (code files) | ○ | ○ | ● | ○ | ○ | – |

Templates for each file: `docs/export/templates/`. Do not add files that have nothing real to say; do not force one structure on every type.

### Minimum knowledge status per type
| Type | Minimum status to export | Note |
|---|---|---|
| Technique | `implemented` | Status shown prominently; consumers decide the risk. |
| Implementation pattern | `tested` | |
| Component | `tested` | |
| Validated solution | `validated` | By definition. |
| Research | any (`experimental` allowed) | Must be labelled as unvalidated research. |
| Performance report | n/a | Must include the full measurement context. |

## Metadata (`metadata.md`)
ID · name · type · version · knowledge status · export status · date · categories · technologies · dependencies (with versions) · compatibility (tested / untested) · origin (experiment IDs, described generically — the consumer does not need access to them) · references · limitations · licence and provenance.

## Integration guide (`integration-guide.md`)
Must cover: what it solves · when to use it · when **not** to use it · prerequisites · dependencies · incorporation procedure · configuration · usage example · post-integration validation · adaptations needed. Framework assumptions (Next.js, React, R3F, GSAP…) are declared explicitly only when the solution actually depends on them.

## Security and intellectual property
- Code written in the playground: state the licence the author applies (decision pending — see the decision register; until set, mark "All rights reserved by the author — reuse by permission").
- Third-party code or assets: include only after verifying their licence permits redistribution; record source, author, licence and attribution in `references.md` → *Provenance*.
- Never include `.env*`, keys, tokens, personal data, machine-specific paths or local tool configuration.

## Review checklist (Phase 5 of the protocol)
- [ ] Integrity: every required file for the type exists; no broken package-relative links.
- [ ] Independence: no playground paths, no `@/` imports, no consumer names (`grep` the folder).
- [ ] Clarity: a reader with only this folder can explain what it does and when not to use it.
- [ ] Reproducibility: the procedure or code runs from the listed prerequisites.
- [ ] Dependencies: all listed with tested versions; none unnecessary.
- [ ] Compatibility: tested and untested environments stated.
- [ ] Limitations: stated, including those inherited from the evaluation.
- [ ] Evidence: validation claims match the source evaluation reports; no invented metrics.
- [ ] Provenance and licence recorded.

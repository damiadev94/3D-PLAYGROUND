# Export protocol

Procedure to turn a Knowledge Base item into an exportable package. Packages are prepared here; **distribution is outside the playground's responsibilities** — the playground never writes to other repositories or systems.

```mermaid
flowchart LR
  A[1 Identification] --> B[2 Evaluation]
  B --> C[3 Documentation]
  C --> D[4 Preparation]
  D --> E[5 Review]
  E -->|issues| C
  E --> F{6 Human approval}
  F -->|rejected| R[Registry: Rejected]
  F -->|approved| G[7 Local publication]
```

| Phase | What | Output | Registry export status |
|---|---|---|---|
| **1 — Identification** | Decide that an item has reuse value: it solves a recurring problem, is not trivially available in official docs, and has a defined scope. | KB item ID chosen | — |
| **2 — Evaluation** | Check the item's knowledge status and evidence against the minimum for its package type (`export-standard.md`). If evidence is missing, stop and evaluate first (`docs/evaluations/evaluation-standard.md`, Part B). | Status + evidence confirmed | — |
| **3 — Documentation** | Complete the KB entry from its template; fill every section with real content or "not verified". | Complete KB entry | — |
| **4 — Preparation** | Create `docs/export/packages/<KB-ID>-<name>/` from `docs/export/templates/`; copy/rewrite code without playground imports; fill metadata. Add a registry row. | Package folder | `Draft` |
| **5 — Review** | Run the review checklist of `export-standard.md` (integrity, clarity, reproducibility, dependencies, compatibility, limitations, evidence, independence, provenance). | Checklist result in the registry observations | `Ready for review` |
| **6 — Approval** | **Human decision.** `validated` knowledge status does not imply approval. | Decision recorded (date, who) | `Approved` or `Rejected` |
| **7 — Local publication** | Freeze the version (commit), record it in the registry. Copying the folder elsewhere is done by whoever consumes it. | Committed package | `Exported` |

## Rules
- Never create packages for knowledge that does not exist or lacks the minimum evidence.
- Never mark `Exported` a package that is only a draft or that was not approved by a human.
- A new version follows the same phases; the previous registry row becomes `Superseded`.
- If the source KB item is demoted, deprecated or rejected, update the package status in the registry (`Superseded` or `Rejected`) and say why.
- No automation modifies external repositories; no destination is recorded as mandatory.

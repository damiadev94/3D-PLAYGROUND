# Knowledge Export System

Turns Knowledge Base items into **self-contained packages** that can be copied by hand into any development environment. The playground produces packages; it does not know, contact or modify their consumers.

| Document | Purpose |
|---|---|
| [`export-standard.md`](export-standard.md) | What a package must contain: principles, IDs and versioning, types and required files, metadata, integration guide, security/IP, review checklist |
| [`export-protocol.md`](export-protocol.md) | The 7-phase procedure from identification to local publication |
| [`export-registry.md`](export-registry.md) | Every package version and its export status |
| [`templates/`](templates/) | One template per package file |
| `packages/` | Created with the first package: `packages/<KB-ID>-<name>/` |

Quick path: pick a KB item → check it meets the minimum status for its type → copy the templates the type requires → fill → run the review checklist → registry row `Ready for review` → human approval.

Knowledge status (`validated`, …) and export status (`Approved`, `Exported`, …) are independent: a validated solution is not exported until a human approves its package.

---
id: KB-XXX-NNN            # KB-TEC (technique) · KB-PAT (pattern) · KB-SOL (validated solution); never reused
name: <Short descriptive name>
kind: technique | implementation-pattern | validated-solution
status: experimental | implemented | tested | validated | deprecated | rejected
categories: [<camera>, <scroll>, <materials>, …]
technologies: [three, react-three-fiber, drei, gsap, scrolltrigger, glsl, …]
origin: [EXP-NNN, …]      # experiments where it is implemented; [] if none
created: YYYY-MM-DD
updated: YYYY-MM-DD
superseded-by:            # required when status = deprecated
evidence: []              # repo-relative paths of evaluation reports
---

# <KB-ID> — <Name>

> One-sentence summary: what it gives you and under which conditions.

## Problem
Which technical need does this solve? Describe it without referring to a specific project.

## Result
Which behaviour or capability does it provide? What does "working" look like?

## Architecture
How it is built: responsibilities, data flow, ownership of each value (who writes, who reads). A diagram if it helps.

## Stack
| Technology | Version tested | Required? | Notes |
|---|---|---|---|
| | | yes / optional | |

Requirements (runtime, browser APIs, rendering features):

## Implementation
- **Structure:** files / units involved and their role.
- **Reference code:** minimal, self-contained excerpt (no playground-only imports, or note which ones need replacing).
- **API / configuration:** parameters, defaults, units.
- **Procedure:** numbered steps to reproduce it from scratch.

## Integration
| Part | Classification | Notes |
|---|---|---|
| | reusable as-is / needs adaptation / concept to re-implement | |

State explicitly which framework assumptions exist (e.g. "requires React 19 + R3F 9", "framework-agnostic Three.js").

## Validation
| Level | Result | Evidence | Environment |
|---|---|---|---|
| Static | passed / failed / not verified | | |
| Build | | | |
| Functional | | | |
| Visual | | | |
| Performance | | | |

Acceptance criteria for this solution (each one checkable):
- [ ] …

## Performance
Real measurements only, each with device, GPU, browser, resolution, DPR and scene. Write "not measured" otherwise. Never present a single measurement as a universal benchmark.

## Compatibility
Tested: browsers/versions, devices, GPUs, dependency versions. Untested: say so.

## Limitations
Conditions under which it fails, degrades or stops being the right choice.

## References
- Official documentation / sources (title + URL; the entry must stay understandable offline).
- Repo-relative files that implement it (for playground readers only; packages must not depend on them).

## Reuse
Contexts where it is useful, preconditions, and when **not** to use it.

## History
| Date | Change | Status |
|---|---|---|
| YYYY-MM-DD | Created | experimental |

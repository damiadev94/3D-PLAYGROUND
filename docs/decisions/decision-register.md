# Decision register

Status values: `accepted` · `proposed` · `superseded` · `deprecated`. New decisions append; never rewrite history — supersede instead.

---

### DEC-001 — Project location and root
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** Use `D:\3D PLAYGROUND` itself as the project root; package name `3d-experience-playground`. The spec moved to `docs/specs/SPEC-001.md`.
- **Context:** The folder already existed next to `CREATIVE-WEB-LAB` and `WEB-PROJECTS`, contained only the spec and was not inside any git repository.
- **Alternatives:** Nested `D:\3D PLAYGROUND\3d-experience-playground\` (extra level with no benefit).
- **Justification:** Matches the "sibling of the other two spaces" requirement with no ambiguity.
- **Consequences:** Path contains a space; all scripts quote paths. Turbopack root pinned in `next.config.ts`.

### DEC-002 — npm instead of pnpm
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** Use npm 11 with `package-lock.json`.
- **Context:** pnpm is not installed. Enabling it via corepack changes global tooling, which the spec forbids (§15).
- **Alternatives:** `corepack enable pnpm`; global `npm i -g pnpm`.
- **Justification:** Spec preference order allows npm when pnpm is unavailable.
- **Consequences:** Lockfile is `package-lock.json` (spec listed `pnpm-lock.yaml`). Migration later = delete lockfile + `pnpm import`.

### DEC-003 — TypeScript 6.0 instead of 7.0
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** Pin `typescript@6.0.3`.
- **Context:** TS 7.0.2 is `latest`, but `eslint-config-next@16.5.1` and `typescript-eslint@8` declare `typescript >=4.8.4 <6.1.0`.
- **Alternatives:** TS 7 with peer-dependency overrides.
- **Justification:** Avoid unsupported combinations in the lint pipeline.
- **Consequences:** Re-evaluate when `typescript-eslint` supports TS 7.

### DEC-004 — ESLint 9 instead of 10
- **Date:** 2026-12-11 · **Status:** accepted (technical debt)
- **Decision:** Pin `eslint@9.39.5`.
- **Context:** ESLint 10 is `latest`; `eslint-plugin-react`, `eslint-plugin-jsx-a11y` and `eslint-plugin-import` (inside `eslint-config-next`) only declare support up to ESLint 9. npm marks 9.x as no longer supported.
- **Alternatives:** ESLint 10 with peer warnings/overrides.
- **Justification:** A supported, consistent plugin set over the newest core.
- **Consequences:** Upgrade when `eslint-config-next` ships ESLint 10-compatible plugins.

### DEC-005 — React 19.3 (R3F peer range)
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** `react@19.3.1`. R3F 9.8.2 requires `react >=19 <19.4`.
- **Consequences:** Do not bump React past 19.3 without checking the R3F peer range.

### DEC-006 — CSS Modules, no UI framework, system fonts
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** Styling with CSS Modules + a minimal `globals.css`; system font stacks; no Tailwind or component library.
- **Context:** Spec §3.4/§12 — experiments own independent visual languages; §4.5 — avoid unnecessary UI dependencies.
- **Alternatives:** Tailwind (author's usual stack), `next/font/google`.
- **Justification:** Zero dependencies, no build-time network fetch, no shared design system imposed on scenes.
- **Consequences:** Tailwind can be introduced later through a new decision if a need appears.

### DEC-007 — Static route folders + central registry (not a dynamic `[slug]` route)
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** Each experiment is a real folder under `src/app/experiments/`; metadata comes from `src/data/experiments.ts` via a slug-typed `getExperiment`.
- **Alternatives:** One `[slug]` route with a component map.
- **Justification:** Per-route code splitting and isolation, freedom for each experiment to add its own layout/files, compile-time check of slugs.
- **Consequences:** Adding an experiment = registry entry + folder (documented in `experiment-architecture.md`); E2E fails if they diverge.

### DEC-008 — Procedural assets and environments only (initial phase)
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** No external models, textures or HDRs. Environments via drei `Environment` + `Lightformer`; product via `LatheGeometry`.
- **Context:** No licensed assets available; drei presets fetch HDRs from an external CDN.
- **Consequences:** EXP-001 has no GLB demo yet (registered limitation). `public/` subfolders are created on first asset.

### DEC-009 — Shared code only at the second consumer; omitted reference folders
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** `src/scenes/*`, `src/components/3d`, `src/lib/utils`, `public/models|textures|images|fonts` from the reference structure were **not** created: nothing uses them yet. Created shared modules: `ExperimentCanvas`, `ExperimentShell`, control primitives (used by 5 experiments), `useScrollProgress` (EXP-004, EXP-008), `usePrefersReducedMotion` (6 experiments), `useWebGLSupport`, `lib/gsap`, `lib/three/webgl`.
- **Justification:** Spec §3.2 and §5 (no empty directories, no premature abstraction).

### DEC-010 — Scroll architecture: ScrollTrigger → ref → damped frame loop
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** ScrollTrigger only produces a 0..1 progress in a ref; the R3F frame loop interpolates with `MathUtils.damp`. HTML uses separate scrubbed timelines.
- **Alternatives:** GSAP timelines tweening Three objects directly with scrub; smooth-scroll library.
- **Justification:** Zero React renders on scroll, frame-rate independent smoothing, one owner per property, native scroll preserved.
- **Consequences:** Pins inside the progress trigger require `refreshPriority: -1` (in the hook).

### DEC-011 — E2E against the production build, with SwiftShader
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** Playwright runs `next start` on port 3100 (build first) with Chromium flags `--enable-unsafe-swiftshader --use-angle=swiftshader`.
- **Justification:** Test what ships; headless Chromium has no GPU.
- **Consequences:** Tests prove rendering and absence of errors, **not** performance. "Canvas not blank" uses a PNG-size heuristic.

### DEC-012 — Claude Code permissions
- **Date:** 2026-12-11 · **Status:** accepted
- **Decision:** `.claude/settings.json` allows only validation scripts and read-only git; installs, Playwright browser installs, commits and pushes ask; `.env*` reads/edits, lockfile and spec edits are denied. Agents: architect without Bash; scene-developer and motion-engineer with Bash for validation; visual-qa with Bash + Write but no Edit.
- **Justification:** Spec §8.5 and §15 (minimum permissions). Command-level limits live in settings because subagent `tools` only accepts tool names.

### DEC-013 — Knowledge Base as a documentation layer
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** Add `docs/knowledge-base/` (README index, templates, initial audit, one folder per content kind) as the single place for reusable technical knowledge (SPEC-002 §4).
- **Context:** Knowledge was spread across skills, experiment READMEs, the setup audit and this register, with no reliability status.
- **Alternatives:** Extend the experiment registry (`src/data/experiments.ts`) with knowledge fields; a docs site or database.
- **Justification:** Markdown + git + YAML front matter is enough to search with `grep` (SPEC-002 §2.5, §11, §16). Keeps the experiment registry focused on demos.
- **Consequences:** Category folders are created with their first entry (consistent with DEC-009). The README index must be updated by hand.

### DEC-014 — Knowledge statuses separate from experiment statuses
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** Knowledge items use `experimental · implemented · tested · validated · deprecated · rejected`. Experiments keep `planned · in-development · validated`. The two scales are independent.
- **Context:** SPEC-002 §5. Both scales contain `validated`, with different meanings.
- **Alternatives:** One unified scale for experiments and knowledge (would change the registry shape and the E2E tests).
- **Justification:** An approved demo does not prove that its internal techniques are reusable, fast or compatible (SPEC-002 §5, "IMPORTANT").
- **Consequences:** `evaluation-standard.md` is split into Part A (experiments) and Part B (knowledge items). No existing experiment or technique was promoted.

### DEC-015 — Documentation standard with typed templates
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** `templates/solution-template.md` (techniques, patterns, validated solutions) plus specific templates for components, research, performance, compatibility and rejected approaches. IDs `KB-<TYPE>-NNN`, never reused; files `<KB-ID>-<kebab-name>.md`.
- **Justification:** SPEC-002 §6 sections apply to solutions; research, benchmarks and rejections need different fields (§4.1, §4.6, §4.8).
- **Consequences:** Every entry carries YAML front matter (`id`, `kind`, `status`, `technologies`, `origin`, `evidence`…) used for search.

### DEC-016 — Knowledge Export System
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** Add `docs/export/` with `export-standard.md`, `export-protocol.md`, `export-registry.md` and file templates. Packages live in `docs/export/packages/<KB-ID>-<name>/` (created with the first package). Package ID = source KB ID; SemVer per package; one registry row per version.
- **Context:** SPEC-002 §8–§10.
- **Alternatives:** A separate package ID scheme; npm packages; automatic sync to consumers.
- **Justification:** A 1:1 KB ↔ package mapping avoids a second identifier. Manual copy keeps the playground unaware of its consumers.
- **Consequences:** No packages exist yet (no item meets the minimum evidence).

### DEC-017 — Package types and minimum status per type
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** Six package types (technique, implementation pattern, component, validated solution, research, performance report), each with its own required files (matrix in `export-standard.md`). Minimum knowledge status: technique `implemented`; pattern and component `tested`; validated solution `validated`; research any status (labelled as unvalidated); performance report n/a.
- **Justification:** SPEC-002 §8.2 asks not to force a single structure; exporting a technique early with its status visible is useful, while code-bearing packages need tests.
- **Consequences:** The status is shown in the package README header so consumers can judge the risk.

### DEC-018 — Export protocol with human approval
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** 7 phases (identification → evaluation → documentation → preparation → review → **human approval** → local publication). Export statuses: `Draft · Ready for review · Approved · Exported · Rejected · Superseded`.
- **Justification:** SPEC-002 §9: `validated` must not imply exported.
- **Consequences:** `Exported` means "committed and approved in this repository"; distribution is outside the playground's responsibilities.

### DEC-019 — Independence from external consumers
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** The Knowledge Base, export system, `CLAUDE.md` and agent instructions do not name or assume any external repository, project, agent system or directory layout. Packages must not reference playground paths.
- **Context:** SPEC-002 §2.1–§2.2. `CLAUDE.md` previously described the playground relative to two named sibling spaces; that sentence was made generic.
- **Alternatives:** Also rewriting DEC-001 and SPEC-001, which mention sibling folders.
- **Justification:** DEC-001 and SPEC-001 are historical records (this register is append-only; `docs/specs/**` is edit-protected). They describe where the repo was created, not a dependency.
- **Consequences:** The export review checklist includes a `grep` for playground paths and consumer names.

### DEC-020 — Promotion criteria for knowledge items
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** Promotion rules in `evaluation-standard.md` Part B: `implemented` = working code + static/build; `tested` = written acceptance criteria + functional evidence + report; `validated` = all criteria + human visual review + real-GPU performance (or a recorded human waiver) + listed compatibility + **human decision**. Evidence must say whether it comes from an automated test, a visual inspection or a real measurement; SwiftShader is never performance evidence (DEC-011).
- **Justification:** SPEC-002 §2.4, §7.
- **Consequences:** The initial audit keeps every candidate at `implemented` at most. The three `rejected` entries (KB-REJ-001…003) only record rejections already decided in the SPEC-001 audit (F-01, F-03) and DEC-008; they are not new decisions.

### DEC-021 — Per-experiment test-image folders (EXP-009)
- **Date:** 2026-12-12 · **Status:** accepted
- **Decision:** EXP-009 may load raster images: committed, licensed ones from `public/textures/09-cursor-lens/` (row in `public/ASSETS.md`), any image from the git-ignored `public/textures/09-cursor-lens/local/`, or a file picked from disk (object URL, never stored). The page lists both folders on the server (`node:fs`, at render/build time).
- **Context:** The cursor lens must be compared on several kinds of imagery (photos, type, gradients). DEC-008 restricted the initial phase to procedural assets; the owner asked for a folder to load test images.
- **Alternatives:** Procedural content only (cannot reproduce photographic references); a static manifest file edited by hand (friction on every new image); a dynamic route reading the folder at request time (does not work on serverless hosts, where `public/` is not on the function filesystem).
- **Justification:** Follows the asset standard (`textures/<experiment-slug>/`) and keeps licensing intact: only registered images can be committed, scratch images stay local.
- **Consequences:** Scope is EXP-009 only; DEC-008 still applies to the other experiments. A production build captures the folder listing at build time. A folder is shared only at a second consumer (DEC-009).

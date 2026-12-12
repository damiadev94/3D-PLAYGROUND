---
name: visual-qa
description: Audit procedure for 3D web experiences in this playground - visual consistency, rendering issues, performance, responsiveness, browser compatibility, accessibility, loading behaviour, memory cleanup and animation quality - producing an evidence-based evaluation report. Use when auditing an experiment, before proposing a status change to validated, or when investigating a reported visual or performance problem.
---

# Visual QA for 3D experiences

## When to use
After implementation handoff, before any status change, or on a bug report.

## Procedure
1. **Static** — `npm run lint`, `npm run typecheck`. Record pass/fail.
2. **Build** — `npm run build`. Record route list and warnings.
3. **Functional** — `npm run test:e2e` (navigation, canvas ready, no console errors, fallback, scroll cleanup, controls). Record the summary line and every failure.
4. **Visual** — `VISUAL_CAPTURE=1 npx playwright test visual-capture --project=desktop-chromium`; open each PNG in `test-results/visual/` and review against the checklist. Also check mobile emulation for scroll experiences.
5. **Performance** — only with a real GPU: open the route with `?stats`, note FPS idle/interacting, draw calls/triangles (`renderer.info`), and memory after navigating away/back 5 times. In headless/software rendering mark this level **not verified**.
6. **Accessibility** — keyboard path (skip link, controls, back link), visible focus, `aria-pressed` on toggles, canvas `aria-label`, contrast of overlaid text, reduced-motion behaviour, no-WebGL fallback.
7. **Write the report** with `docs/evaluations/report-template.md`.

## Visual checklist
- Composition: subject framed, nothing clipped by UI overlays at 1280×720 and 390×844.
- Rendering: no z-fighting, shadow acne, peter-panning, aliasing on thin lines, banding in gradients, black metals.
- Colour: intended palette, no washed-out tone mapping.
- Motion: no jumps when interrupting, easing consistent, no jitter (damping), reversible scroll.
- Loading: no flash of unstyled canvas; fallback states look intentional.

## Severity
- **critical** — crash, blank scene, content inaccessible, console errors on load.
- **major** — criterion failed, visible artifact at default view, leak after navigation.
- **minor** — polish issues, edge-case artifacts.
- **note** — observations and ideas.

## Common mistakes
- Treating a successful build as visual validation.
- Reporting SwiftShader FPS as real performance.
- Fixing code during an audit — report it and hand off instead.

## Validation of the report
Every finding has evidence; every validation level is marked passed / failed / not verified; the recommended status is justified against the experiment's `validationCriteria`.

---
id: KB-REJ-001
name: autoAlpha for scroll-revealed text
kind: rejected-approach
status: rejected
categories: [scroll, accessibility, html-webgl-sync]
technologies: [gsap, scrolltrigger]
origin: [EXP-004, EXP-007, EXP-008]
created: 2026-12-12
updated: 2026-12-12
replaced-by: Tween `opacity` only (keep `visibility` untouched)
evidence: [docs/evaluations/reports/SPEC-001-setup-audit-2026-12-11.md]
---

# KB-REJ-001 — autoAlpha for scroll-revealed text

## Original problem
Reveal HTML copy (chapters, captions) as the user scrolls through a 3D narrative, starting hidden and fading in.

## Approach tried
GSAP `autoAlpha` (opacity + `visibility`) on text blocks, animated by scrubbed ScrollTrigger timelines. Unread blocks start at `autoAlpha: 0`.

## Why it was rejected
`autoAlpha: 0` sets `visibility: hidden`, which removes the not-yet-revealed text from the accessibility tree and from find-in-page. Content that must stay readable without WebGL or without scrolling became unavailable.

## Problems found
- Finding F-01 (major) in the SPEC-001 setup audit: the no-WebGL fallback E2E test could not find the chapter headings of the scroll experiments.
- The failure is invisible in a visual review: the page looks identical with either approach.

## What was used instead
Tween `opacity` only (e.g. `from(el, { opacity: 0 })`). Text stays in the accessibility tree at all times. The first block of a narrative is excluded from the reveal so the page never loads blank. Rule recorded in the `scroll-experiences` skill.

## Reconsider when
The hidden element is purely decorative (no text content), or it must also be removed from keyboard focus order while hidden — then `visibility: hidden` is desirable, and text alternatives must exist elsewhere.

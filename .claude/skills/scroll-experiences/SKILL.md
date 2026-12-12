---
name: scroll-experiences
description: Scroll-driven 3D experiences with GSAP ScrollTrigger in this playground - scroll progress mapping, scrubbing, pinning, timeline sync, camera choreography along curves, section transitions, HTML and WebGL synchronization and responsive scroll behaviour. Use when a scene or HTML sequence is controlled by scroll position.
---

# Scroll experiences

## When to use
Any experiment where scroll position drives the scene or HTML (EXP-004, EXP-008 and successors).

## Architecture (mandatory)
```
document scroll ──ScrollTrigger──▶ progressRef.value (0..1) ──useFrame + damp──▶ camera / lights / objects
                └─ScrollTrigger (scrub) ─▶ HTML timelines (reveals, pinned steps, progress bar)
```
- Use `useScrollProgress(triggerRef)` from `@/hooks/useScrollProgress`. It writes into a ref: **no React renders on scroll.**
- The canvas is `position: fixed; inset: 0; pointer-events: none; z-index: 0`; HTML story is above it (`z-index: 1`).

## Procedure
1. Write the HTML story first: real sections with headings and text. It must read well without WebGL.
2. Wrap the story in one element (`storyRef`) and get progress with `useScrollProgress(storyRef)`.
3. In the scene: `smoothed = damp(smoothed, progress, λ, delta)` (λ ≈ 3–4); with reduced motion use the raw value.
4. Camera choreography: `CatmullRomCurve3` for position and a second curve (or fixed point) for the look target; `getPointAt(p, camera.position)` writes without allocating.
5. Keyframed values (lights, colours, fog): sample keyframes by segment (`sampleKeyframes` in EXP-008) and `lerpColors` / `MathUtils.lerp` into refs.
6. HTML animation: `scrub: true` timelines per section inside `useGSAP({ scope })`; decoration under `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
7. Pinning: `pin: true` with an explicit `end` (e.g. `+=160%`). If a pinned section lives inside the progress trigger, the progress trigger must refresh after it (`refreshPriority: -1`, already in the hook).

## Good practices
- One source of truth for progress; HTML and scene derive from the same range.
- Test both scroll directions; scrubbed animations must be fully reversible.
- Use `vh`-based section heights and re-check on mobile (address bar resize triggers refresh).
- Prefer `scrub: true` + damping in the scene over `scrub: 1` + damping (double smoothing feels laggy).

## Common mistakes
- Writing progress to React state → re-render every scroll event.
- Creating ScrollTriggers outside `useGSAP` → leaks and stale pin spacers after navigation.
- Pins created after a trigger that contains them, without refresh ordering → wrong `end`.
- Canvas capturing pointer/scroll events (forgot `pointer-events: none`).
- Hiding text with `from` tweens without a reduced-motion path.
- Revealing copy with `autoAlpha`: it sets `visibility: hidden`, which removes not-yet-scrolled headings from the accessibility tree (screen readers can't navigate to them). Tween `opacity` instead. Caught by `tests/e2e/fallback.spec.ts`.

## Validation
- `tests/e2e/experiments.spec.ts › scroll experiments`: scroll end to end, navigate away, `.pin-spacer` count is 0, no errors.
- Manual: scroll fast/slow both ways on desktop and mobile emulation; text and scene stay in sync.
- Without WebGL (`tests/e2e/fallback.spec.ts`): narrative still readable.

## References
- ScrollTrigger docs: https://gsap.com/docs/v3/Plugins/ScrollTrigger/

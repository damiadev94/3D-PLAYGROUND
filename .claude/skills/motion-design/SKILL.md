---
name: motion-design
description: GSAP motion design for 3D and HTML in this playground - timelines, easing, stagger, transitions, camera and object animation, synchronization with the R3F frame loop, interruptibility, reduced motion and cleanup with useGSAP. Use when creating or reviewing any GSAP animation, camera move or scene transition.
---

# Motion design with GSAP

## When to use
Timelines, transitions between states, intro sequences, camera moves, HTML copy animation. For scroll-driven work also load `scroll-experiences`.

## Procedure
1. **Define the beat as data.** Shots/states with target values, duration and ease (`shots.ts` in EXP-003, `sceneStates.ts` in EXP-006). Data first makes moves comparable and testable.
2. **Pick one owner per property.** GSAP tweens a value; `useFrame` must not also write it. If the frame loop needs to apply something derived (e.g. `lookAt(target)`), GSAP tweens the *input* (target vector), the loop applies it.
3. **Build inside `useGSAP`** (import from `@/lib/gsap`). Use `dependencies` to rebuild on state change. Before building, `timelineRef.current?.kill()` — the new timeline starts from current values, so interruptions never jump.
4. **Tween Three objects directly:** `gsap.to(camera.position, { x, y, z })`, `gsap.to(light, { intensity })`, `gsap.to(color, { r, g, b })` (convert hex with `new Color(hex)`), proxies for arrays (`morphTargetInfluences`) and angles (orbit).
5. **Side effects in `onUpdate`:** `camera.updateProjectionMatrix()` when tweening `fov`.
6. **Choreograph** with timeline positions: out (0) → camera/light (0.2) → morph (0.4) → in (1.0). Overlap beats; avoid strictly sequential chains.
7. **Reduced motion:** compute durations through a helper (`time(s) => reduced ? 0 : s`) so states still change, instantly. For HTML decoration use `gsap.matchMedia()` inside `useGSAP`.
8. **First run:** apply the initial state instantly (`isFirstRun` ref) so mount does not animate from defaults unless an intro is intended.

## Easing guide
- `power2.inOut`: neutral camera moves. `power3.out`: intros/entrances. `power2.in`: exits.
- `back.out(1.4–1.8)`: playful object pops. `none`: scrubbed scroll and constant-speed tracking.

## Good practices
- `overwrite: true` (or killing the timeline) for repeated user-triggered moves.
- Keep durations in data, not scattered literals.
- Coordinate HTML and WebGL through one event (e.g. `onIntroStart` callback in EXP-007), not two clocks.

## Common mistakes
- Tweening a React prop/state value → re-render per frame.
- Forgetting cleanup when creating tweens outside `useGSAP` (event handlers): wrap with `contextSafe`.
- Tweening camera while OrbitControls is enabled.
- Animating from hidden on mount without a no-JS/no-WebGL path (content must stay visible if the animation never starts).

## Validation
- Spam the controls: no mixed states, no jumps (`tests/e2e/experiments.spec.ts` covers EXP-006).
- Emulate `prefers-reduced-motion: reduce` (DevTools Rendering panel): states still change.
- Navigate away mid-animation: no console errors.

## References
- GSAP docs: https://gsap.com/docs/v3/ · React: https://gsap.com/resources/React

---
name: r3f-development
description: React Three Fiber development rules for this playground - Canvas setup through ExperimentCanvas, declarative components, useFrame and useThree, events, Suspense, resource disposal, performance and integration with React 19 and the React Compiler lint rules. Use whenever writing, reviewing or debugging any R3F component, hook or scene.
---

# React Three Fiber development

## When to use
Any code that renders inside a `<Canvas>`, or React code that feeds data into a scene.

## Procedure
1. **Entry point.** Render scenes through `@/components/canvas/ExperimentCanvas` (client-only, WebGL fallback, error boundary, Suspense, `?stats`). Pass a descriptive `label`, `camera`, and `shadows` only if needed.
2. **Component split.** `<Name>Experiment.tsx` (client: state + HTML controls + canvas) → `<Name>Scene.tsx` (inside canvas). Data/config in plain `.ts` files.
3. **Declarative first.** Geometries and materials as JSX children (`<boxGeometry args={...} />`) — R3F creates and disposes them. Changing `args` recreates the object; changing other props mutates it.
4. **Per-frame work** in `useFrame((state, delta) => ...)`:
   - mutate through refs (`meshRef.current.rotation.y += speed * delta`),
   - use `delta` for frame-rate independence and `MathUtils.damp` for smoothing,
   - never call `setState` here.
5. **Reading context.** `useThree((s) => s.camera)` with a selector to avoid re-renders. `state.viewport.dpr` for pixel-ratio-aware uniforms.
6. **State from HTML.** React state in the parent → props into the scene. Changing a prop re-renders the scene component once, which is fine for discrete changes (presets, colourways), never for continuous ones (scroll, pointer) → use refs.
7. **Replacing GPU resources.** Change the `key` to remount (e.g. particle count in EXP-005) so the old buffer is disposed.
8. **Async assets.** `useGLTF`, `useTexture` inside the scene; `ExperimentCanvas` already wraps children in `<Suspense>`. Preload with `useGLTF.preload(url)` when routes are known.

## React Compiler lint rules (eslint-plugin-react-hooks v7)
- `react-hooks/immutability`: do **not** mutate values returned by hooks (e.g. a `useMemo` uniforms object) inside `useFrame`. Mutate through a ref to the Three object: `materialRef.current.uniforms.uTime.value += delta`.
- `react-hooks/use-memo`: pass an inline arrow to `useMemo`.
- `useRef(new Vector3())` is allowed and is the idiom for scratch objects owned by one component instance.
- Module-scope Three objects must be **read-only constants** (e.g. keyframe colours). Never mutate shared module objects: experiments must not share mutable state.

## Good practices
- Selectors in `useThree`, `useMemo` for heavy data, module constants for static data.
- Instancing (`<instancedMesh>` or drei `<Instances>`) for repeated objects.
- `frameloop="demand"` + `invalidate()` for static scenes that only change on interaction.
- Keep helpers and `<Stats>` behind flags.

## Common mistakes
- Creating `new THREE.*` in render without memoization → leaks and GC churn.
- Imperatively created geometry/material/texture/render targets without `dispose()` in a cleanup.
- Two controllers on the camera (OrbitControls + GSAP) at the same time.
- `drei <Environment>` with children captures once (`frames=1`): key it by preset to rebuild.
- Expecting `useGSAP`'s `scope` selector text to find Three objects — it only scopes DOM.

## Validation
- Lint + typecheck clean (`npm run lint`, `npm run typecheck`).
- E2E: canvas reaches `data-canvas-state="ready"` and no console errors (`tests/e2e/experiments.spec.ts`).
- React DevTools profiler (manual): no renders during idle animation.
- Navigating away and back repeatedly does not grow `renderer.info.memory` (manual, `?stats`).

## References
- Patterns used in this repo: [patterns.md](patterns.md)
- R3F docs: https://r3f.docs.pmnd.rs/ · drei: https://drei.docs.pmnd.rs/

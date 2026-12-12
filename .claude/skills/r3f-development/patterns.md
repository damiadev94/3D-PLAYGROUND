# R3F patterns used in the playground

## Ref mutation in the frame loop (EXP-001)
```tsx
const groupRef = useRef<Group>(null);
useFrame((_, delta) => {
  if (!groupRef.current) return;
  groupRef.current.rotation.y += SPEED * delta;
});
```

## Uniforms through the material ref (EXP-005)
```tsx
const materialRef = useRef<ShaderMaterial>(null);
const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
useFrame((_, delta) => {
  const live = materialRef.current?.uniforms;
  if (!live?.uTime) return;
  live.uTime.value += delta;
});
<shaderMaterial ref={materialRef} uniforms={uniforms} ... />
```

## Remount to replace buffers (EXP-005)
```tsx
<ParticleField key={count} count={count} />
```

## Scroll progress ref → damped scene (EXP-004 / EXP-008)
```tsx
const progress = useScrollProgress(storyRef); // RefObject<{ value: number }>
// inside the scene
useFrame((state, delta) => {
  smoothed.current = MathUtils.damp(smoothed.current, progress.current.value, 4, delta);
  path.getPointAt(smoothed.current, state.camera.position);
});
```

## Procedural morph target on a JSX geometry (EXP-006)
```tsx
useLayoutEffect(() => {
  addCubeMorphTarget(geometryRef.current!);
  meshRef.current!.updateMorphTargets();
}, []);
```
Declare this effect before any `useGSAP` that reads `morphTargetInfluences` (effects run in order).

## Instancing (EXP-008)
Set matrices once in `useLayoutEffect` with a local `Object3D` dummy; set `instanceMatrix.needsUpdate = true` and `computeBoundingSphere()`.

"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import { CatmullRomCurve3, Color, MathUtils, Vector3, type Group, type MeshStandardMaterial } from "three";
import type { ScrollProgress } from "@/hooks/useScrollProgress";

interface ScrollSceneProps {
  progress: RefObject<ScrollProgress>;
  reducedMotion: boolean;
}

const LOOK_AT = new Vector3(0, 0, 0);
const COLOR_START = new Color("#f472b6");
const COLOR_END = new Color("#60a5fa");

/**
 * Reads scroll progress every frame and damps toward it, so the scene is
 * frame-rate independent and smooth even when scroll events are coarse.
 */
export function ScrollScene({ progress, reducedMotion }: ScrollSceneProps) {
  const sculptureRef = useRef<Group>(null);
  const materialRef = useRef<MeshStandardMaterial>(null);
  const smoothed = useRef(0);

  const cameraPath = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(0, 0.5, 9),
        new Vector3(5, 2.5, 5),
        new Vector3(4, -1, -3),
        new Vector3(-3, 3, -4),
        new Vector3(-1.5, 0.4, 3.2),
      ]),
    [],
  );

  useFrame((state, delta) => {
    const target = progress.current.value;
    // Reduced motion: follow scroll exactly, without the eased catch-up.
    smoothed.current = reducedMotion ? target : MathUtils.damp(smoothed.current, target, 4, delta);
    const p = smoothed.current;

    cameraPath.getPointAt(p, state.camera.position);
    state.camera.lookAt(LOOK_AT);

    if (sculptureRef.current) {
      sculptureRef.current.rotation.y = p * Math.PI * 2;
      sculptureRef.current.rotation.x = p * Math.PI * 0.5;
      const scale = 1 + Math.sin(p * Math.PI) * 0.35;
      sculptureRef.current.scale.setScalar(scale);
    }
    materialRef.current?.color.lerpColors(COLOR_START, COLOR_END, p);
  });

  return (
    <>
      <color attach="background" args={["#0c0a12"]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <pointLight position={[-4, -2, 2]} intensity={20} color="#a78bfa" />

      <group ref={sculptureRef}>
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshStandardMaterial ref={materialRef} roughness={0.3} metalness={0.4} flatShading />
        </mesh>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.15} />
        </mesh>
      </group>

      {[2.6, 3.4, 4.2].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2 + index * 0.35, index * 0.6, 0]}>
          <torusGeometry args={[radius, 0.015, 8, 160]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
        </mesh>
      ))}
    </>
  );
}

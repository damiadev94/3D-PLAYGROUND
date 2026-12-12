"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import styles from "./fundamentals.module.css";

const ROTATION_SPEED = 0.35; // radians per second

/**
 * Three primitives, one per material model, so the effect of lighting on each
 * model can be compared side by side:
 * - MeshBasicMaterial: unlit, ignores lights.
 * - MeshLambertMaterial: diffuse only, per-vertex lighting.
 * - MeshStandardMaterial: PBR (roughness/metalness).
 */
function Primitives({ animate }: { animate: boolean }) {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!animate || !groupRef.current) return;
    // Mutate the scene graph directly: no React state per frame.
    for (const child of groupRef.current.children) {
      child.rotation.y += ROTATION_SPEED * delta;
      child.rotation.x += ROTATION_SPEED * 0.5 * delta;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1, 0]}>
      <mesh position={[-2.4, 0, 0]} castShadow>
        <boxGeometry args={[1.3, 1.3, 1.3]} />
        <meshBasicMaterial color="#6ee7b7" />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.85, 48, 32]} />
        <meshLambertMaterial color="#93c5fd" />
      </mesh>
      <mesh position={[2.4, 0, 0]} castShadow>
        <torusKnotGeometry args={[0.55, 0.2, 160, 24]} />
        <meshStandardMaterial color="#f472b6" roughness={0.35} metalness={0.2} />
      </mesh>
    </group>
  );
}

export function FundamentalsExperiment() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className={styles.stage}>
      <ExperimentCanvas
        label="Three rotating primitives (cube, sphere, torus knot) with basic, lambert and standard materials over a grid."
        shadows
        camera={{ position: [4.5, 3.5, 6.5], fov: 45, near: 0.1, far: 100 }}
      >
        <color attach="background" args={["#0f1115"]} />

        <ambientLight intensity={0.35} />
        <directionalLight
          position={[4, 6, 3]}
          intensity={2.2}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
          shadow-bias={-0.0005}
        />

        <Primitives animate={!reducedMotion} />

        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#1a1d24" roughness={1} />
        </mesh>
        <gridHelper args={[20, 20, "#3b4252", "#262a33"]} position-y={0.001} />
        <axesHelper args={[1.5]} position={[-4.5, 0.01, -4.5]} />

        <OrbitControls makeDefault enableDamping target={[0, 1, 0]} minDistance={3} maxDistance={18} maxPolarAngle={Math.PI / 2.05} />
      </ExperimentCanvas>

      <ul className={styles.legend} aria-label="Material models">
        <li>
          <span style={{ background: "#6ee7b7" }} /> Basic — unlit
        </li>
        <li>
          <span style={{ background: "#93c5fd" }} /> Lambert — diffuse
        </li>
        <li>
          <span style={{ background: "#f472b6" }} /> Standard — PBR
        </li>
      </ul>
    </div>
  );
}

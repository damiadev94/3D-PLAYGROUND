"use client";

import { useState } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { ControlPanel, OptionGroup } from "@/components/ui/ControlPanel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { CameraRig } from "./CameraRig";
import { allShots, moveShots, pointsOfInterest, poiShots, type Vec3 } from "./shots";
import styles from "./camera.module.css";

function Monolith({ position, color, height }: { position: Vec3; color: string; height: number }) {
  return (
    <group position={position}>
      <mesh position-y={height / 2} castShadow>
        <boxGeometry args={[0.9, height, 0.9]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position-y={0.01} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.9, 1.05, 48]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function CameraSet() {
  return (
    <>
      <color attach="background" args={["#0b1020"]} />
      <fog attach="fog" args={["#0b1020", 12, 34]} />
      <hemisphereLight args={["#bcd3ff", "#1a1420", 0.8]} />
      <directionalLight position={[6, 10, 6]} intensity={1.8} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} />

      <Monolith position={pointsOfInterest.a} color="#93c5fd" height={2.4} />
      <Monolith position={pointsOfInterest.b} color="#fbbf24" height={3.4} />
      <Monolith position={pointsOfInterest.c} color="#f472b6" height={1.8} />

      {/* Depth markers make dolly vs zoom perspective differences readable. */}
      {Array.from({ length: 9 }, (_, index) => (
        <mesh key={index} position={[-8 + index * 2, 0.25, -8]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      ))}

      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#121827" roughness={1} />
      </mesh>
      <gridHelper args={[60, 60, "#1f2a44", "#172036"]} position-y={0.002} />
    </>
  );
}

export function CameraAnimationExperiment() {
  const reducedMotion = usePrefersReducedMotion();
  const [shotId, setShotId] = useState<string>("establishing");
  const shot = allShots.find((entry) => entry.id === shotId) ?? allShots[0];
  if (!shot) throw new Error("No camera shots defined.");

  return (
    <div className={styles.stage}>
      <ExperimentCanvas
        label="A night set with three coloured monoliths; the camera performs cinematic moves between them."
        shadows
        camera={{ position: [0, 6, 14], fov: 45 }}
      >
        <CameraSet />
        <CameraRig shot={shot} reducedMotion={reducedMotion} />
      </ExperimentCanvas>

      <ControlPanel label="Camera controls">
        <OptionGroup
          legend="Camera move"
          options={moveShots.map(({ id, label }) => ({ value: id, label }))}
          value={moveShots.some((entry) => entry.id === shotId) ? shotId : null}
          onChange={setShotId}
        />
        <OptionGroup
          legend="Points of interest"
          options={poiShots.map(({ id, label }) => ({ value: id, label }))}
          value={poiShots.some((entry) => entry.id === shotId) ? shotId : null}
          onChange={setShotId}
        />
        {reducedMotion ? <p className={styles.note}>Reduced motion is on: shots cut instead of travelling.</p> : null}
      </ControlPanel>
    </div>
  );
}

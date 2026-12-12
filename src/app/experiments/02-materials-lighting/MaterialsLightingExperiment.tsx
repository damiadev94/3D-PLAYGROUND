"use client";

import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { useState } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { ControlPanel, OptionGroup } from "@/components/ui/ControlPanel";
import { getLightingPreset, lightingPresets, type LightingPreset, type LightingPresetId } from "./lightingPresets";
import styles from "./materials.module.css";

const GRID_STEPS = 5;
const SPACING = 1.15;
const stepValues = Array.from({ length: GRID_STEPS }, (_, index) => index / (GRID_STEPS - 1));

/** Rows = metalness (bottom 0 → top 1), columns = roughness (left 0 → right 1). */
function StandardMatrix() {
  const offset = ((GRID_STEPS - 1) * SPACING) / 2;
  return (
    <group position={[-1.8, 0.6, 0]}>
      {stepValues.map((metalness, row) =>
        stepValues.map((roughness, column) => (
          <mesh
            key={`${row}-${column}`}
            position={[column * SPACING - offset, row * SPACING, 0]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[0.45, 48, 32]} />
            <meshStandardMaterial color="#d9d4cc" roughness={roughness} metalness={metalness} />
          </mesh>
        )),
      )}
    </group>
  );
}

/** MeshPhysicalMaterial features not available in the standard model. */
function PhysicalSamples() {
  return (
    <group position={[3.4, 0.6, 0]}>
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.55, 64, 48]} />
        <meshPhysicalMaterial color="#b0122b" roughness={0.45} metalness={0} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.55, 64, 48]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.05} transmission={1} thickness={0.8} ior={1.45} />
      </mesh>
      <mesh position={[0, 3, 0]} castShadow>
        <sphereGeometry args={[0.55, 64, 48]} />
        <meshPhysicalMaterial color="#1b1b1f" roughness={0.6} sheen={1} sheenColor="#8fb3ff" sheenRoughness={0.4} />
      </mesh>
    </group>
  );
}

function Lighting({ preset }: { preset: LightingPreset }) {
  return (
    <>
      <color attach="background" args={[preset.background]} />
      <ambientLight intensity={preset.ambientIntensity} />
      <directionalLight
        color={preset.keyLight.color}
        intensity={preset.keyLight.intensity}
        position={preset.keyLight.position}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />
      <pointLight
        color={preset.pointLight.color}
        intensity={preset.pointLight.intensity}
        position={preset.pointLight.position}
        distance={12}
        decay={2}
      />
      {/*
        Procedural environment: rendered once into a cube map, no HDR download.
        Keyed by preset because the cube map is captured a single time (frames = 1).
      */}
      <Environment key={preset.id} resolution={256} environmentIntensity={preset.environmentIntensity}>
        <Lightformer form="rect" intensity={2} color={preset.environmentColor} position={[0, 5, -6]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1} color="#ffffff" position={[-6, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={1.5} color={preset.pointLight.color} position={[6, 3, 2]} scale={2} />
      </Environment>
    </>
  );
}

export function MaterialsLightingExperiment() {
  const [presetId, setPresetId] = useState<LightingPresetId>("studio");
  const preset = getLightingPreset(presetId);

  return (
    <div className={styles.stage} style={{ background: preset.background }}>
      <ExperimentCanvas
        label="A grid of spheres varying roughness and metalness, plus clearcoat, glass and sheen samples, under switchable lighting presets."
        shadows
        camera={{ position: [-0.3, 3.6, 11.5], fov: 42 }}
      >
        <Lighting preset={preset} />
        <StandardMatrix />
        <PhysicalSamples />
        <mesh rotation-x={-Math.PI / 2} position-y={0} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#2a2a30" roughness={0.9} />
        </mesh>
        <OrbitControls makeDefault enableDamping target={[-0.3, 2.9, 0]} minDistance={4} maxDistance={20} maxPolarAngle={Math.PI / 2.05} />
      </ExperimentCanvas>

      <ControlPanel label="Lighting controls">
        <OptionGroup
          legend="Lighting preset"
          options={lightingPresets.map(({ id, label }) => ({ value: id, label }))}
          value={presetId}
          onChange={setPresetId}
        />
        <p className={styles.axes}>
          Grid: roughness 0 → 1 (left → right) · metalness 0 → 1 (bottom → top). Right column: clearcoat, transmission,
          sheen.
        </p>
      </ControlPanel>
    </div>
  );
}

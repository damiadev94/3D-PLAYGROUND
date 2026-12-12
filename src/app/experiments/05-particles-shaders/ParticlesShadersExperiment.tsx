"use client";

import { OrbitControls } from "@react-three/drei";
import { useState } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { ControlPanel, OptionGroup, RangeControl } from "@/components/ui/ControlPanel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ParticleField } from "./ParticleField";
import styles from "./particles.module.css";

const countOptions = [
  { value: "5000", label: "5k" },
  { value: "25000", label: "25k" },
  { value: "100000", label: "100k" },
] as const;

type CountOption = (typeof countOptions)[number]["value"];

const REDUCED_MOTION_FACTOR = 0.1;

export function ParticlesShadersExperiment() {
  const reducedMotion = usePrefersReducedMotion();
  const [count, setCount] = useState<CountOption>("25000");
  const [speed, setSpeed] = useState(1);
  const [size, setSize] = useState(60);
  const effectiveSpeed = reducedMotion ? speed * REDUCED_MOTION_FACTOR : speed;

  return (
    <div className={styles.stage}>
      <ExperimentCanvas
        label="A spiral galaxy of glowing particles rotating, animated entirely on the GPU by custom shaders."
        camera={{ position: [0, 4.5, 9], fov: 50 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#05040a"]} />
        <ParticleField key={count} count={Number(count)} speed={effectiveSpeed} size={size} />
        <OrbitControls makeDefault enableDamping minDistance={3} maxDistance={20} />
      </ExperimentCanvas>

      <ControlPanel label="Particle controls">
        <OptionGroup legend="Particle count" options={countOptions} value={count} onChange={setCount} />
        <RangeControl
          id="particle-speed"
          label="Speed"
          min={0}
          max={3}
          step={0.1}
          value={speed}
          onChange={setSpeed}
          formatValue={(value) => `${value.toFixed(1)}×`}
        />
        <RangeControl id="particle-size" label="Point size" min={10} max={160} step={5} value={size} onChange={setSize} />
        {reducedMotion ? <p className={styles.note}>Reduced motion is on: speed is scaled down to 10%.</p> : null}
      </ControlPanel>
    </div>
  );
}

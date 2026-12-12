"use client";

import { useState } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { ControlPanel, OptionGroup } from "@/components/ui/ControlPanel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { sceneStates, type SceneStateId } from "./sceneStates";
import { TransitionsScene } from "./TransitionsScene";
import styles from "./transitions.module.css";

export function SceneTransitionsExperiment() {
  const reducedMotion = usePrefersReducedMotion();
  const [stateId, setStateId] = useState<SceneStateId>("origin");

  return (
    <div className={styles.stage}>
      <ExperimentCanvas
        label="A central shape that morphs between sphere and cube while camera, lighting and surrounding objects transition between three scene states."
        camera={{ position: [0, 1.5, 7], fov: 45 }}
      >
        <TransitionsScene stateId={stateId} reducedMotion={reducedMotion} />
      </ExperimentCanvas>

      <ControlPanel label="Scene state controls">
        <OptionGroup
          legend="Scene state"
          options={sceneStates.map(({ id, label }) => ({ value: id, label }))}
          value={stateId}
          onChange={setStateId}
        />
        <p className={styles.hint}>Click quickly between states: each transition starts from wherever the last one stopped.</p>
      </ControlPanel>
    </div>
  );
}

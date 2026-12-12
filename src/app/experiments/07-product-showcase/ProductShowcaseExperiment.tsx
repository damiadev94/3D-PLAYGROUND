"use client";

import { useCallback, useRef, useState } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { ControlPanel, OptionGroup } from "@/components/ui/ControlPanel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";
import { colorways, getColorway, type ColorwayId } from "./colorways";
import { ProductScene } from "./ProductScene";
import styles from "./product.module.css";

const features = [
  { label: "Glass", value: "Hand-finished crystal shell" },
  { label: "Cap", value: "Solid machined metal" },
  { label: "Volume", value: "50 ml" },
];

export function ProductShowcaseExperiment() {
  const reducedMotion = usePrefersReducedMotion();
  const [colorwayId, setColorwayId] = useState<ColorwayId>("amber");
  const [turns, setTurns] = useState(0);
  const [introStarted, setIntroStarted] = useState(false);
  const copyRef = useRef<HTMLDivElement>(null);
  const colorway = getColorway(colorwayId);

  const handleIntroStart = useCallback(() => setIntroStarted(true), []);

  // HTML copy enters when the 3D intro starts, so both read as one sequence.
  // Without WebGL the intro never starts and the copy stays visible as is.
  useGSAP(
    () => {
      if (!introStarted || reducedMotion) return;
      gsap.from("[data-copy]", { opacity: 0, y: 24, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.6 });
    },
    { dependencies: [introStarted, reducedMotion], scope: copyRef },
  );

  return (
    <div className={styles.stage}>
      <div className={styles.canvas}>
        <ExperimentCanvas
          label={`A fragrance bottle in the ${colorway.label} colourway on a light studio set. Drag to rotate within limits.`}
          shadows
          camera={{ position: [0, 2.6, 10], fov: 32 }}
        >
          <ProductScene colorway={colorway} turns={turns} reducedMotion={reducedMotion} onIntroStart={handleIntroStart} />
        </ExperimentCanvas>
      </div>

      <div ref={copyRef} className={styles.copy}>
        <p className={styles.kicker} data-copy>
          Concept product · Studio
        </p>
        <h2 className={styles.title} data-copy>
          Halo <span>Eau de Parfum</span>
        </h2>
        <p className={styles.lead} data-copy>
          A study of glass, liquid and metal under studio light. Every word on this side is HTML.
        </p>
        <dl className={styles.features} data-copy>
          {features.map((feature) => (
            <div key={feature.label}>
              <dt>{feature.label}</dt>
              <dd>{feature.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ControlPanel label="Product controls">
        <OptionGroup
          legend="Colourway"
          options={colorways.map(({ id, label }) => ({ value: id, label }))}
          value={colorwayId}
          onChange={setColorwayId}
        />
        <fieldset className={styles.turns}>
          <legend>Rotate</legend>
          <button type="button" onClick={() => setTurns((value) => value - 1)}>
            ↺ 90°
          </button>
          <button type="button" onClick={() => setTurns((value) => value + 1)}>
            ↻ 90°
          </button>
        </fieldset>
      </ControlPanel>
    </div>
  );
}

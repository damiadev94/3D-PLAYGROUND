"use client";

import { useRef } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { gsap, useGSAP } from "@/lib/gsap";
import { ScrollScene } from "./ScrollScene";
import styles from "./scroll.module.css";

const pinnedSteps = [
  { value: "01", text: "ScrollTrigger maps scroll to a 0..1 progress value." },
  { value: "02", text: "The value lives in a ref, so React never re-renders on scroll." },
  { value: "03", text: "useFrame damps the scene toward that value every frame." },
];

export function ScrollAnimationExperiment() {
  const storyRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLElement>(null);
  const progress = useScrollProgress(storyRef);
  const reducedMotion = usePrefersReducedMotion();

  // HTML-side choreography. matchMedia inside useGSAP is reverted with the context.
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        for (const element of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
          gsap.from(element, {
            // opacity (not autoAlpha): visibility:hidden would remove unread text from the accessibility tree.
            opacity: 0,
            y: 48,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top 85%", end: "top 45%", scrub: true },
          });
        }
      });

      // Pinning runs regardless of motion preference: it is layout, not decoration.
      const pinTimeline = gsap.timeline({
        scrollTrigger: { trigger: pinRef.current, start: "top top", end: "+=160%", pin: true, scrub: true },
      });
      pinTimeline.from("[data-pin-step]", { opacity: 0.15, x: -24, stagger: 0.6, ease: "none" });
    },
    { scope: storyRef },
  );

  return (
    <>
      <div className={styles.stage}>
        <ExperimentCanvas
          label="A faceted sculpture surrounded by rings; the camera travels around it as the page scrolls."
          camera={{ position: [0, 0.5, 9], fov: 45 }}
        >
          <ScrollScene progress={progress} reducedMotion={reducedMotion} />
        </ExperimentCanvas>
      </div>

      <div ref={storyRef} className={styles.story}>
        <section className={styles.section}>
          <div className={styles.copy}>
            <p className={styles.kicker}>Scroll to begin</p>
            <h2 className={styles.heading}>Scroll is the timeline.</h2>
            <p>Every pixel of scroll moves the camera along a curve. Scroll back up and the scene rewinds.</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.copy} data-reveal>
            <h2 className={styles.heading}>Scrubbed, not triggered.</h2>
            <p>Animations are tied to scroll position, so they are reversible and never get out of sync with the reader.</p>
          </div>
        </section>

        <section ref={pinRef} className={`${styles.section} ${styles.pinned}`} aria-label="How it works">
          <div className={styles.copy}>
            <h2 className={styles.heading}>Pinned section</h2>
            <ol className={styles.steps}>
              {pinnedSteps.map((step) => (
                <li key={step.value} data-pin-step>
                  <span className={styles.stepValue}>{step.value}</span>
                  {step.text}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.right}`}>
          <div className={styles.copy} data-reveal>
            <h2 className={styles.heading}>HTML and WebGL in sync.</h2>
            <p>Text stays in the DOM: selectable, accessible and indexable. Only the scene lives in the canvas.</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.copy} data-reveal>
            <h2 className={styles.heading}>End of the sequence.</h2>
            <p>Leaving this route reverts every ScrollTrigger created here.</p>
          </div>
        </section>
      </div>
    </>
  );
}

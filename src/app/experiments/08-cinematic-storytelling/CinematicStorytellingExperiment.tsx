"use client";

import { useRef } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { gsap, useGSAP } from "@/lib/gsap";
import { chapters } from "./chapters";
import { StoryScene } from "./StoryScene";
import styles from "./story.module.css";

export function CinematicStorytellingExperiment() {
  const storyRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(storyRef);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      // Progress bar: scrubbed against the same trigger range as the scene.
      gsap.fromTo(
        barRef.current,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: storyRef.current, start: "top top", end: "bottom bottom", scrub: true } },
      );

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // The first chapter is on screen at load: it must not start hidden.
        for (const element of gsap.utils.toArray<HTMLElement>("[data-chapter-copy]").slice(1)) {
          gsap.from(element.children, {
            // opacity (not autoAlpha): visibility:hidden would remove unread text from the accessibility tree.
            opacity: 0,
            y: 36,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top 85%", end: "top 40%", scrub: true },
          });
        }
      });
    },
    { scope: storyRef },
  );

  return (
    <>
      <div className={styles.stage}>
        <ExperimentCanvas
          label="A plain of stone monoliths around a beacon; as the page scrolls the day passes from dawn to night and the camera descends among the stones."
          shadows
          camera={{ position: [0, 14, 34], fov: 40, far: 200 }}
        >
          <StoryScene progress={progress} reducedMotion={reducedMotion} />
        </ExperimentCanvas>
      </div>

      <div className={styles.progress} aria-hidden="true">
        <div ref={barRef} className={styles.progressBar} />
      </div>

      <div ref={storyRef} className={styles.story}>
        {chapters.map((chapter) => (
          <section key={chapter.id} className={styles.chapter} aria-labelledby={`chapter-${chapter.id}`}>
            <div className={styles.copy} data-chapter-copy>
              <p className={styles.number}>Chapter {chapter.number}</p>
              <h2 id={`chapter-${chapter.id}`} className={styles.title}>
                {chapter.title}
              </h2>
              <p className={styles.text}>{chapter.text}</p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

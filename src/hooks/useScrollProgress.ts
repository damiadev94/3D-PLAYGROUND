"use client";

import { useRef, type RefObject } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

export interface ScrollProgress {
  /** Normalized 0..1 progress of the trigger element through the viewport. */
  value: number;
}

/**
 * Maps the scroll of `triggerRef` (from its top hitting the viewport top to its
 * bottom hitting the viewport bottom) to a mutable 0..1 value.
 *
 * The value lives in a ref on purpose: 3D scenes read it inside useFrame, so
 * scrolling never triggers React re-renders. The ScrollTrigger is created in
 * useGSAP and reverted automatically on unmount.
 */
export function useScrollProgress(
  triggerRef: RefObject<HTMLElement | null>,
): RefObject<ScrollProgress> {
  const progressRef = useRef<ScrollProgress>({ value: 0 });

  useGSAP(
    () => {
      const trigger = triggerRef.current;
      if (!trigger) {
        throw new Error("useScrollProgress: trigger element is not mounted.");
      }
      ScrollTrigger.create({
        trigger,
        start: "top top",
        end: "bottom bottom",
        // Refresh after any pinned section inside the trigger, whose spacer
        // changes the trigger's height.
        refreshPriority: -1,
        onUpdate: (self) => {
          progressRef.current.value = self.progress;
        },
      });
    },
    { scope: triggerRef },
  );

  return progressRef;
}

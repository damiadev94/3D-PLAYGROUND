"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { PerspectiveCamera, Vector3 } from "three";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Shot } from "./shots";

interface CameraRigProps {
  shot: Shot;
  reducedMotion: boolean;
}

/**
 * Responsibility split:
 * - GSAP tweens camera.position, the look-at target and the FOV.
 * - The frame loop only applies lookAt(target) once per frame.
 * A new shot kills the running timeline and starts from the current values,
 * so interrupting a move never jumps.
 */
export function CameraRig({ shot, reducedMotion }: CameraRigProps) {
  const camera = useThree((state) => state.camera);
  const targetRef = useRef(new Vector3(0, 1, -1));
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useFrame(() => {
    camera.lookAt(targetRef.current);
  });

  useGSAP(
    () => {
      if (!(camera instanceof PerspectiveCamera)) {
        throw new Error("CameraRig requires a PerspectiveCamera.");
      }
      timelineRef.current?.kill();

      const target = targetRef.current;
      const speed = reducedMotion ? 0 : 1;
      const timeline = gsap.timeline({ defaults: { ease: shot.ease } });
      const updateProjection = () => camera.updateProjectionMatrix();

      timeline.to(camera, { fov: shot.fov, duration: 0.8 * speed, onUpdate: updateProjection }, 0);

      if (shot.kind === "static") {
        timeline.to(camera.position, { x: shot.position[0], y: shot.position[1], z: shot.position[2], duration: shot.duration * speed }, 0);
        timeline.to(target, { x: shot.target[0], y: shot.target[1], z: shot.target[2], duration: shot.duration * speed }, 0);
      }

      if (shot.kind === "track") {
        // Reach the start framing first, then travel at constant speed.
        const approach = 1.2 * speed;
        timeline.to(camera.position, { x: shot.from.position[0], y: shot.from.position[1], z: shot.from.position[2], duration: approach, ease: "power2.inOut" }, 0);
        timeline.to(target, { x: shot.from.target[0], y: shot.from.target[1], z: shot.from.target[2], duration: approach, ease: "power2.inOut" }, 0);
        timeline.to(camera.position, { x: shot.to.position[0], y: shot.to.position[1], z: shot.to.position[2], duration: shot.duration * speed }, approach);
        timeline.to(target, { x: shot.to.target[0], y: shot.to.target[1], z: shot.to.target[2], duration: shot.duration * speed }, approach);
      }

      if (shot.kind === "orbit") {
        const [targetX, targetY, targetZ] = shot.target;
        const startAngle = Math.atan2(camera.position.x - targetX, camera.position.z - targetZ);
        const orbit = { angle: startAngle };
        const placeOnOrbit = () => {
          camera.position.set(
            targetX + Math.sin(orbit.angle) * shot.radius,
            shot.height,
            targetZ + Math.cos(orbit.angle) * shot.radius,
          );
        };
        const approach = 1.2 * speed;
        timeline.to(target, { x: targetX, y: targetY, z: targetZ, duration: approach, ease: "power2.inOut" }, 0);
        timeline.to(
          camera.position,
          {
            x: targetX + Math.sin(startAngle) * shot.radius,
            y: shot.height,
            z: targetZ + Math.cos(startAngle) * shot.radius,
            duration: approach,
            ease: "power2.inOut",
          },
          0,
        );
        if (!reducedMotion) {
          timeline.to(orbit, { angle: startAngle + Math.PI * 2 * shot.turns, duration: shot.duration, onUpdate: placeOnOrbit }, approach);
        }
      }

      timelineRef.current = timeline;
    },
    { dependencies: [shot, reducedMotion, camera] },
  );

  return null;
}

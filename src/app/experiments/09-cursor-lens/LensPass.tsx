"use client";

import { useFBO } from "@react-three/drei";
import { createPortal, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { MathUtils, Scene, Vector2, type IUniform, type ShaderMaterial } from "three";
import type { LensQuality, LensSettings } from "./lensPresets";
import { lensFragmentShader, lensVertexShader } from "./lensShader";

interface LensPassProps {
  settings: LensSettings;
  quality: LensQuality;
  debug: boolean;
  reducedMotion: boolean;
  /** Background of the content scene where no backdrop covers it. */
  background: string;
  /** Content scene: rendered into the render target, never directly to screen. */
  children: ReactNode;
}

interface PointerTracking {
  /** Pointer position in canvas UV (0..1, y up). */
  x: number;
  y: number;
  /** True while a mouse hovers the page or a touch/pen is down. */
  active: boolean;
}

interface LensMotion {
  x: number;
  y: number;
  radius: number;
  idleTime: number;
}

interface LensUniforms {
  uResolution: IUniform<Vector2>;
  uCenter: IUniform<Vector2>;
  uRadius: IUniform<number>;
  uPixelRatio: IUniform<number>;
  uRefraction: IUniform<number>;
  uBevelWidth: IUniform<number>;
  uMagnification: IUniform<number>;
  uDispersion: IUniform<number>;
  uRim: IUniform<number>;
  uDebug: IUniform<number>;
}

const RADIUS_LAMBDA = 6;
const MAX_DELTA = 0.1;

function readUniforms(material: ShaderMaterial): LensUniforms | null {
  const u = material.uniforms;
  const { uResolution, uCenter, uRadius, uPixelRatio, uRefraction, uBevelWidth, uMagnification, uDispersion, uRim, uDebug } = u;
  if (!uResolution || !uCenter || !uRadius || !uPixelRatio || !uRefraction || !uBevelWidth || !uMagnification || !uDispersion || !uRim || !uDebug) {
    return null;
  }
  return { uResolution, uCenter, uRadius, uPixelRatio, uRefraction, uBevelWidth, uMagnification, uDispersion, uRim, uDebug };
}

/** Idle path when nothing points at the page: a slow Lissajous curve. */
function autopilot(time: number): [number, number] {
  return [0.5 + 0.26 * Math.sin(time * 0.35), 0.5 + 0.2 * Math.sin(time * 0.52 + 1.3)];
}

/**
 * Renders `children` into an offscreen target, then draws a fullscreen quad
 * that applies the lens shader to that texture.
 *
 * useFrame with priority 1 takes over rendering (R3F stops its automatic
 * render), so the order per frame is: content → target, lens quad → screen.
 */
export function LensPass({ settings, quality, debug, reducedMotion, background, children }: LensPassProps) {
  const gl = useThree((state) => state.gl);
  const contentScene = useMemo(() => new Scene(), []);
  // Fullscreen target (follows canvas size × DPR); MSAA because the canvas
  // antialias flag does not apply to offscreen targets.
  const target = useFBO({ samples: 4 });
  const materialRef = useRef<ShaderMaterial>(null);
  const pointerRef = useRef<PointerTracking>({ x: 0.5, y: 0.5, active: false });
  const motionRef = useRef<LensMotion>({ x: 0.5, y: 0.5, radius: 0, idleTime: 0 });

  const uniforms = useMemo(
    () => ({
      uScene: { value: target.texture },
      uResolution: { value: new Vector2(1, 1) },
      uCenter: { value: new Vector2(0.5, 0.5) },
      uRadius: { value: 0 },
      uPixelRatio: { value: 1 },
      uRefraction: { value: 0 },
      uBevelWidth: { value: 0.1 },
      uMagnification: { value: 1 },
      uDispersion: { value: 0 },
      uRim: { value: 0 },
      uDebug: { value: 0 },
    }),
    // Stable object: values are written per frame through the material ref.
    [target],
  );
  const defines = useMemo(() => ({ SAMPLES: Number(quality) }), [quality]);

  // Pointer → ref. Listeners live on window/document so HTML overlays (the
  // control panel) do not interrupt tracking.
  useEffect(() => {
    const element = gl.domElement;
    const root = document.documentElement;

    const track = (event: PointerEvent): void => {
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const pointer = pointerRef.current;
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = 1 - (event.clientY - rect.top) / rect.height;
      // Touch/pen only "point" while in contact; a mouse points while hovering.
      pointer.active = event.pointerType === "mouse" || event.buttons > 0;
    };
    const release = (event: PointerEvent): void => {
      if (event.pointerType !== "mouse") pointerRef.current.active = false;
    };
    const leave = (): void => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerdown", track, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", release, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", track);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      root.removeEventListener("pointerleave", leave);
    };
  }, [gl]);

  useFrame((state, rawDelta) => {
    const material = materialRef.current;
    if (!material) return;
    const u = readUniforms(material);
    if (!u) return;

    const delta = Math.min(rawDelta, MAX_DELTA);
    const motion = motionRef.current;
    const pointer = pointerRef.current;

    let targetX = 0.5;
    let targetY = 0.5;
    if (pointer.active) {
      targetX = pointer.x;
      targetY = pointer.y;
    } else if (!reducedMotion) {
      motion.idleTime += delta;
      [targetX, targetY] = autopilot(motion.idleTime);
    }

    if (reducedMotion) {
      // No inertia, no grow-in: the lens sits exactly where it is pointed.
      motion.x = targetX;
      motion.y = targetY;
      motion.radius = settings.radius;
    } else {
      motion.x = MathUtils.damp(motion.x, targetX, settings.followSpeed, delta);
      motion.y = MathUtils.damp(motion.y, targetY, settings.followSpeed, delta);
      motion.radius = MathUtils.damp(motion.radius, settings.radius, RADIUS_LAMBDA, delta);
    }

    const dpr = state.viewport.dpr;
    u.uResolution.value.set(state.size.width * dpr, state.size.height * dpr);
    u.uCenter.value.set(motion.x, motion.y);
    u.uRadius.value = motion.radius * dpr;
    u.uPixelRatio.value = dpr;
    u.uRefraction.value = settings.refraction;
    u.uBevelWidth.value = settings.bevelWidth;
    u.uMagnification.value = settings.magnification;
    u.uDispersion.value = settings.dispersion;
    u.uRim.value = settings.rim;
    u.uDebug.value = debug ? 1 : 0;

    const renderer = state.gl;
    renderer.setRenderTarget(target);
    renderer.render(contentScene, state.camera);
    renderer.setRenderTarget(null);
    renderer.render(state.scene, state.camera);
  }, 1);

  return (
    <>
      {createPortal(
        <>
          <color attach="background" args={[background]} />
          {children}
        </>,
        contentScene,
      )}
      <mesh frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        {/* key: changing the SAMPLES define needs a recompiled program. */}
        <shaderMaterial
          key={quality}
          ref={materialRef}
          vertexShader={lensVertexShader}
          fragmentShader={lensFragmentShader}
          uniforms={uniforms}
          defines={defines}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}

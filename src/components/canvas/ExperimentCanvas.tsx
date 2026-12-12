"use client";

import { Stats } from "@react-three/drei";
import { Canvas, type CanvasProps, type RootState } from "@react-three/fiber";
import { Suspense, useState, useSyncExternalStore, type ReactNode } from "react";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import styles from "./canvas.module.css";

type CanvasState = "mounting" | "ready";

export interface ExperimentCanvasProps extends Omit<CanvasProps, "children"> {
  /** Accessible description of what the scene shows. */
  label: string;
  children: ReactNode;
  /** Shown instead of the scene when WebGL is unavailable. */
  fallback?: ReactNode;
  className?: string;
}

const noopSubscribe = () => () => {};
const readStatsFlag = () => new URLSearchParams(window.location.search).has("stats");

/**
 * Standard entry point for every 3D scene in the playground:
 * - client-only rendering (nothing WebGL-related runs on the server),
 * - WebGL capability check with an HTML fallback,
 * - error boundary + Suspense around the scene,
 * - sane defaults (DPR clamped to 2, antialias) that experiments can override,
 * - `?stats` query flag to show an FPS/ms panel for performance checks,
 * - `data-canvas-state` attribute used by E2E tests.
 */
export function ExperimentCanvas({
  label,
  children,
  fallback,
  className,
  onCreated,
  dpr = [1, 2],
  gl,
  ...canvasProps
}: ExperimentCanvasProps) {
  const support = useWebGLSupport();
  const showStats = useSyncExternalStore(noopSubscribe, readStatsFlag, () => false);
  const [canvasState, setCanvasState] = useState<CanvasState>("mounting");
  const wrapperClassName = className ? `${styles.wrapper} ${className}` : styles.wrapper;

  if (support === "pending") {
    return <div className={wrapperClassName} data-canvas-state="pending" aria-hidden="true" />;
  }

  if (support === "unsupported") {
    return (
      <div className={wrapperClassName} data-canvas-state="unsupported">
        {fallback ?? (
          <div className={styles.fallback} role="status" data-testid="webgl-fallback">
            <p className={styles.fallbackTitle}>WebGL is not available on this device.</p>
            <p className={styles.fallbackText}>
              The interactive 3D scene cannot be displayed. The written content of this experiment is still available.
            </p>
          </div>
        )}
      </div>
    );
  }

  const handleCreated = (state: RootState): void => {
    setCanvasState("ready");
    onCreated?.(state);
  };

  return (
    <div className={wrapperClassName} data-canvas-state={canvasState}>
      <SceneErrorBoundary>
        <Canvas
          role="img"
          aria-label={label}
          dpr={dpr}
          gl={gl ?? { antialias: true, powerPreference: "high-performance" }}
          onCreated={handleCreated}
          {...canvasProps}
        >
          <Suspense fallback={null}>{children}</Suspense>
          {showStats ? <Stats /> : null}
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}

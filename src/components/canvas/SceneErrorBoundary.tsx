"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import styles from "./canvas.module.css";

interface SceneErrorBoundaryProps {
  children: ReactNode;
}

interface SceneErrorBoundaryState {
  error: Error | null;
  attempt: number;
}

/**
 * Catches errors thrown while creating or rendering a 3D scene (R3F re-throws
 * Canvas errors into the parent tree) and shows a recoverable HTML message.
 * The rest of the page keeps working.
 */
export class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  override state: SceneErrorBoundaryState = { error: null, attempt: 0 };

  static getDerivedStateFromError(error: Error): Partial<SceneErrorBoundaryState> {
    return { error };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("[scene] 3D scene crashed:", error, info.componentStack);
  }

  private readonly retry = (): void => {
    this.setState((previous) => ({ error: null, attempt: previous.attempt + 1 }));
  };

  override render(): ReactNode {
    const { error, attempt } = this.state;
    if (error) {
      return (
        <div className={styles.fallback} role="alert" data-testid="scene-error">
          <p className={styles.fallbackTitle}>The 3D scene failed to load.</p>
          <p className={styles.fallbackText}>{error.message}</p>
          <button type="button" className={styles.fallbackButton} onClick={this.retry}>
            Retry
          </button>
        </div>
      );
    }
    // Keying by attempt remounts the scene from scratch on retry.
    return <div key={attempt} className={styles.fill}>{this.props.children}</div>;
  }
}

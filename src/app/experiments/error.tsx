"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ExperimentErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Route-level error boundary for every experiment segment. */
export default function ExperimentError({ error, reset }: ExperimentErrorProps) {
  useEffect(() => {
    console.error("[experiment] Route crashed:", error);
  }, [error]);

  return (
    <main
      id="main"
      role="alert"
      style={{ display: "grid", placeContent: "center", gap: "1rem", minHeight: "100dvh", padding: "2rem", textAlign: "center" }}
    >
      <h1>This experiment crashed</h1>
      <p style={{ color: "var(--text-muted)" }}>{error.message}</p>
      <p style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
        <button type="button" onClick={() => reset()}>
          Retry
        </button>
        <Link href="/" style={{ color: "inherit" }}>
          Back to the index
        </Link>
      </p>
    </main>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { detectWebGLSupport, type WebGLSupport } from "@/lib/three/webgl";

const noopSubscribe = () => () => {};

/** "pending" on the server and during hydration, then the detected support. */
export function useWebGLSupport(): WebGLSupport {
  return useSyncExternalStore<WebGLSupport>(noopSubscribe, detectWebGLSupport, () => "pending");
}

export type WebGLSupport = "pending" | "supported" | "unsupported";

let cachedSupport: Exclude<WebGLSupport, "pending"> | null = null;

/**
 * Detects whether the browser can create a WebGL context. The probe context is
 * released immediately so it does not count against the browser context limit.
 * The result is cached because hardware support does not change during a session.
 */
export function detectWebGLSupport(): Exclude<WebGLSupport, "pending"> {
  if (cachedSupport) return cachedSupport;

  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!context) {
      cachedSupport = "unsupported";
      return cachedSupport;
    }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    cachedSupport = "supported";
  } catch (error) {
    console.warn("[webgl] Context probe failed, falling back to HTML.", error);
    cachedSupport = "unsupported";
  }

  return cachedSupport;
}

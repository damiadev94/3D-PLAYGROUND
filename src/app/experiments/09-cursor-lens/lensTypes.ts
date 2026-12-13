/**
 * Types and constants shared by the server page (image discovery) and the
 * client experiment. Must stay free of Node-only imports.
 */

/** Where a test image comes from. */
export type LensImageOrigin = "library" | "local" | "upload";

export interface LensImage {
  /** Stable id used by the content selector. */
  id: string;
  /** Human-readable name (file name). */
  label: string;
  /** URL the texture loader fetches (public path or blob: URL). */
  url: string;
  origin: LensImageOrigin;
}

/** Content shown under the lens. */
export type ContentSource = { kind: "procedural" } | { kind: "image"; image: LensImage };

export type ImageStatus =
  | { state: "idle" }
  | { state: "loading"; label: string }
  | { state: "ready"; label: string }
  | { state: "error"; message: string };

/** Public folder (relative to /public) scanned for committed, licensed test images. */
export const LIBRARY_FOLDER = "textures/09-cursor-lens";
/** Git-ignored subfolder for quick local tests with any image. */
export const LOCAL_FOLDER = `${LIBRARY_FOLDER}/local`;

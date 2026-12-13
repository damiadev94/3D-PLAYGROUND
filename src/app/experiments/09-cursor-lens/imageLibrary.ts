import { readdir } from "node:fs/promises";
import path from "node:path";
import { LIBRARY_FOLDER, LOCAL_FOLDER, type LensImage, type LensImageOrigin } from "./lensTypes";

/**
 * Server-only: lists the test images available to the lens experiment.
 * Imported by page.tsx only (never by a client component), so `node:fs`
 * stays out of the client bundle.
 *
 * The page is statically rendered: the dev server re-reads the folders on
 * every request, a production build captures them at build time.
 */

const IMAGE_EXTENSION = /\.(png|jpe?g|webp|avif)$/i;

function isMissingFolderError(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}

async function listFolder(relativeFolder: string, origin: LensImageOrigin): Promise<LensImage[]> {
  const absoluteFolder = path.join(process.cwd(), "public", ...relativeFolder.split("/"));
  try {
    const entries = await readdir(absoluteFolder, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && IMAGE_EXTENSION.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b))
      .map((name) => ({
        id: `${origin}:${name}`,
        label: name,
        url: `/${relativeFolder}/${encodeURIComponent(name)}`,
        origin,
      }));
  } catch (error) {
    // A missing folder simply means "no images"; anything else is a real failure.
    if (isMissingFolderError(error)) return [];
    throw error;
  }
}

export async function listLensImages(): Promise<LensImage[]> {
  const [library, local] = await Promise.all([listFolder(LIBRARY_FOLDER, "library"), listFolder(LOCAL_FOLDER, "local")]);
  return [...library, ...local];
}

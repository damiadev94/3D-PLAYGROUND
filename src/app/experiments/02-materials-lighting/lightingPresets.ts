export type LightingPresetId = "studio" | "sunset" | "night";

export interface LightingPreset {
  id: LightingPresetId;
  label: string;
  background: string;
  ambientIntensity: number;
  keyLight: { color: string; intensity: number; position: [number, number, number] };
  pointLight: { color: string; intensity: number; position: [number, number, number] };
  /** Strength of the procedural environment map reflections. */
  environmentIntensity: number;
  /** Colour of the large environment softbox. */
  environmentColor: string;
}

export const lightingPresets: readonly LightingPreset[] = [
  {
    id: "studio",
    label: "Studio",
    background: "#16181d",
    ambientIntensity: 0.15,
    keyLight: { color: "#ffffff", intensity: 2.4, position: [5, 7, 4] },
    pointLight: { color: "#9ec5ff", intensity: 6, position: [-4, 2.5, 3] },
    environmentIntensity: 1,
    environmentColor: "#ffffff",
  },
  {
    id: "sunset",
    label: "Sunset",
    background: "#2a1610",
    ambientIntensity: 0.1,
    keyLight: { color: "#ffb36b", intensity: 3, position: [-7, 2.2, 2] },
    pointLight: { color: "#ff5ea8", intensity: 8, position: [4, 1.5, 3] },
    environmentIntensity: 0.7,
    environmentColor: "#ff9a5a",
  },
  {
    id: "night",
    label: "Night",
    background: "#05070d",
    ambientIntensity: 0.04,
    keyLight: { color: "#7d9cff", intensity: 0.7, position: [3, 8, -4] },
    pointLight: { color: "#59f0ff", intensity: 12, position: [0, 2, 3.5] },
    environmentIntensity: 0.25,
    environmentColor: "#4a6cff",
  },
];

export function getLightingPreset(id: LightingPresetId): LightingPreset {
  const preset = lightingPresets.find((entry) => entry.id === id);
  if (!preset) throw new Error(`Unknown lighting preset "${id}"`);
  return preset;
}

export type ColorwayId = "amber" | "rose" | "noir";

export interface Colorway {
  id: ColorwayId;
  label: string;
  liquid: string;
  metal: string;
  metalRoughness: number;
}

export const colorways: readonly Colorway[] = [
  { id: "amber", label: "Amber", liquid: "#e08a1e", metal: "#d4a64a", metalRoughness: 0.22 },
  { id: "rose", label: "Rose", liquid: "#e7809a", metal: "#e2b4a5", metalRoughness: 0.18 },
  { id: "noir", label: "Noir", liquid: "#2a2135", metal: "#2b2b30", metalRoughness: 0.35 },
];

export function getColorway(id: ColorwayId): Colorway {
  const colorway = colorways.find((entry) => entry.id === id);
  if (!colorway) throw new Error(`Unknown colorway "${id}"`);
  return colorway;
}

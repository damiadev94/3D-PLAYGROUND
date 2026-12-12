export type SceneStateId = "origin" | "bloom" | "monument";
export type ObjectGroupId = "shards" | "pillars" | "none";

export interface SceneState {
  id: SceneStateId;
  label: string;
  background: string;
  keyLightColor: string;
  keyLightIntensity: number;
  cameraPosition: readonly [number, number, number];
  /** 0 = sphere, 1 = cube. */
  morph: number;
  visibleGroup: ObjectGroupId;
  coreColor: string;
}

export const sceneStates: readonly SceneState[] = [
  {
    id: "origin",
    label: "Origin",
    background: "#0b0f14",
    keyLightColor: "#ffffff",
    keyLightIntensity: 2,
    cameraPosition: [0, 1.5, 7],
    morph: 0,
    visibleGroup: "none",
    coreColor: "#e2e8f0",
  },
  {
    id: "bloom",
    label: "Bloom",
    background: "#1d0b1f",
    keyLightColor: "#ff7ad9",
    keyLightIntensity: 3,
    cameraPosition: [4.5, 3, 5.5],
    morph: 0.35,
    visibleGroup: "shards",
    coreColor: "#f9a8d4",
  },
  {
    id: "monument",
    label: "Monument",
    background: "#06140f",
    keyLightColor: "#7cffc4",
    keyLightIntensity: 2.6,
    cameraPosition: [-5, 1, 5],
    morph: 1,
    visibleGroup: "pillars",
    coreColor: "#34d399",
  },
];

export function getSceneState(id: SceneStateId): SceneState {
  const state = sceneStates.find((entry) => entry.id === id);
  if (!state) throw new Error(`Unknown scene state "${id}"`);
  return state;
}

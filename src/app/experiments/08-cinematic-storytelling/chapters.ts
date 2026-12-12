import { Color } from "three";

export interface Chapter {
  id: string;
  number: string;
  title: string;
  text: string;
}

export const chapters: readonly Chapter[] = [
  { id: "dawn", number: "I", title: "Dawn", text: "Before anything moves, the light arrives first. The monoliths wait in a cold blue field." },
  { id: "noon", number: "II", title: "Noon", text: "The sun climbs overhead. Shadows shorten, and the path between the stones becomes clear." },
  { id: "dusk", number: "III", title: "Dusk", text: "Warm light rakes across the plain. The camera lowers to walk among the stones." },
  { id: "night", number: "IV", title: "Night", text: "The sky goes dark and the beacon at the centre is the only thing left burning." },
];

/** Lighting keyframe per chapter. Colours are constants and never mutated. */
export interface LightKeyframe {
  sky: Color;
  sun: Color;
  sunIntensity: number;
  /** Angle of the sun along its arc, radians (0 = east horizon, PI = west horizon). */
  sunAngle: number;
  ambient: number;
  beacon: number;
  stars: number;
}

export const lightKeyframes: readonly LightKeyframe[] = [
  { sky: new Color("#8fa6c7"), sun: new Color("#ffd2b0"), sunIntensity: 1.2, sunAngle: 0.25, ambient: 0.45, beacon: 0, stars: 0 },
  { sky: new Color("#bcd8f2"), sun: new Color("#ffffff"), sunIntensity: 2.6, sunAngle: Math.PI / 2, ambient: 0.6, beacon: 0, stars: 0 },
  { sky: new Color("#d9875a"), sun: new Color("#ff9152"), sunIntensity: 1.8, sunAngle: Math.PI - 0.3, ambient: 0.35, beacon: 0.6, stars: 0.1 },
  { sky: new Color("#070a14"), sun: new Color("#5b6fa8"), sunIntensity: 0.25, sunAngle: Math.PI - 0.05, ambient: 0.12, beacon: 3, stars: 1 },
];

/** Returns the two keyframes around `progress` and the local blend factor. */
export function sampleKeyframes(progress: number): { from: LightKeyframe; to: LightKeyframe; t: number } {
  const segments = lightKeyframes.length - 1;
  const scaled = Math.min(Math.max(progress, 0), 1) * segments;
  const index = Math.min(Math.floor(scaled), segments - 1);
  const from = lightKeyframes[index];
  const to = lightKeyframes[index + 1];
  if (!from || !to) throw new Error("Lighting keyframes are misconfigured.");
  return { from, to, t: scaled - index };
}

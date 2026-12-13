/** Lens parameters edited from the HTML controls and written into shader uniforms. */
export interface LensSettings {
  /** Lens radius in CSS pixels. */
  radius: number;
  /** Outward push on the rim bevel, as a fraction of the radius (0 = no edge bend). */
  refraction: number;
  /** Width of the refracting bevel, as a fraction of the radius. */
  bevelWidth: number;
  /** Uniform zoom factor across the lens (1 = none). The dominant effect. */
  magnification: number;
  /** Spread between the red and blue displacement (0 = no colour fringes). */
  dispersion: number;
  /** Rim line, fresnel and highlight intensity. */
  rim: number;
  /** Damping lambda for pointer follow: higher = snappier, lower = more inertia. */
  followSpeed: number;
}

export type LensPresetId = "subtle" | "reference" | "prism";

export const lensPresets: Record<LensPresetId, { label: string; settings: LensSettings }> = {
  subtle: {
    label: "Subtle",
    settings: {
      radius: 120,
      magnification: 1.25,
      refraction: 0.15,
      bevelWidth: 0.1,
      dispersion: 0.04,
      rim: 0.5,
      followSpeed: 10,
    },
  },
  reference: {
    label: "Reference",
    settings: {
      radius: 145,
      magnification: 1.5,
      refraction: 0.3,
      bevelWidth: 0.14,
      dispersion: 0.08,
      rim: 0.85,
      followSpeed: 8,
    },
  },
  prism: {
    label: "Prism",
    settings: {
      radius: 170,
      magnification: 1.8,
      refraction: 0.5,
      bevelWidth: 0.22,
      dispersion: 0.25,
      rim: 1,
      followSpeed: 6,
    },
  },
};

export const presetOptions = (Object.keys(lensPresets) as LensPresetId[]).map((id) => ({
  value: id,
  label: lensPresets[id].label,
}));

/** Number of spectral taps per pixel inside the lens (shader `SAMPLES` define). */
export const qualityOptions = [
  { value: "3", label: "3 taps" },
  { value: "8", label: "8 taps" },
] as const;

export type LensQuality = (typeof qualityOptions)[number]["value"];

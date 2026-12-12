export type Vec3 = readonly [number, number, number];

interface ShotBase {
  id: string;
  label: string;
  fov: number;
  duration: number;
  ease: string;
}

/** Move to a fixed position looking at a fixed target. */
export interface StaticShot extends ShotBase {
  kind: "static";
  position: Vec3;
  target: Vec3;
}

/** Camera and target travel in parallel between two framings (truck / tracking). */
export interface TrackShot extends ShotBase {
  kind: "track";
  from: { position: Vec3; target: Vec3 };
  to: { position: Vec3; target: Vec3 };
}

/** Circle around a target at a fixed radius and height. */
export interface OrbitShot extends ShotBase {
  kind: "orbit";
  target: Vec3;
  radius: number;
  height: number;
  turns: number;
}

export type Shot = StaticShot | TrackShot | OrbitShot;

export const pointsOfInterest = {
  a: [-4, 0, -1] as Vec3,
  b: [0, 0, -4] as Vec3,
  c: [4, 0, 0.5] as Vec3,
};

export const moveShots: readonly Shot[] = [
  {
    kind: "static",
    id: "establishing",
    label: "Establishing",
    position: [0, 6, 14],
    target: [0, 1, -1],
    fov: 45,
    duration: 2,
    ease: "power2.inOut",
  },
  {
    // Dolly: the camera physically moves closer. Perspective changes.
    kind: "static",
    id: "dolly",
    label: "Dolly in",
    position: [0, 2.2, 3],
    target: [0, 1.4, -4],
    fov: 45,
    duration: 2.2,
    ease: "power3.inOut",
  },
  {
    // Zoom: the camera stays at the establishing position, only the FOV narrows.
    kind: "static",
    id: "zoom",
    label: "Zoom in",
    position: [0, 6, 14],
    target: [0, 1.4, -4],
    fov: 14,
    duration: 2.2,
    ease: "power3.inOut",
  },
  {
    kind: "track",
    id: "tracking",
    label: "Tracking",
    from: { position: [-7, 1.6, 5], target: [-7, 1.2, -1] },
    to: { position: [7, 1.6, 5], target: [7, 1.2, -1] },
    fov: 40,
    duration: 5,
    ease: "none",
  },
  {
    kind: "orbit",
    id: "orbit",
    label: "Orbit",
    target: [0, 1, -1],
    radius: 10,
    height: 4,
    turns: 1,
    fov: 45,
    duration: 8,
    ease: "power1.inOut",
  },
];

function poiShot(id: string, label: string, poi: Vec3): StaticShot {
  return {
    kind: "static",
    id,
    label,
    position: [poi[0] + 2.2, 2.2, poi[2] + 3.4],
    target: [poi[0], 1.3, poi[2]],
    fov: 40,
    duration: 1.8,
    ease: "power2.inOut",
  };
}

export const poiShots: readonly Shot[] = [
  poiShot("poi-a", "Point A", pointsOfInterest.a),
  poiShot("poi-b", "Point B", pointsOfInterest.b),
  poiShot("poi-c", "Point C", pointsOfInterest.c),
];

export const allShots: readonly Shot[] = [...moveShots, ...poiShots];

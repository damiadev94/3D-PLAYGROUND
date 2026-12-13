import type { Experiment, ExperimentStatus, Technology } from "@/types/experiment";

/**
 * Central experiment registry: the single source of truth for the index page,
 * the experiment shells (metadata + info panel) and the E2E test matrix.
 * To add an experiment, follow docs/architecture/experiment-architecture.md.
 */
export const experiments = [
  {
    id: "EXP-001",
    slug: "01-3d-fundamentals",
    title: "3D Fundamentals",
    summary: "Scene, camera, renderer, geometries, materials, lights and orbit controls.",
    objective: "Study the building blocks of Three.js through React Three Fiber.",
    description:
      "Three primitives with three material models (basic, lambert, standard) lit by ambient + directional light, a perspective camera and OrbitControls. Animation mutates refs inside useFrame, never React state.",
    technologies: ["three", "react-three-fiber", "drei"],
    implementation: [
      "Declarative scene graph: group > mesh > geometry + material.",
      "Per-frame rotation through useFrame and refs (no re-renders).",
      "OrbitControls with damping and distance limits.",
      "Grid + axes helpers to read world orientation.",
    ],
    expectedResult: "A readable scene where the difference between material models and light types is visible while orbiting.",
    validationCriteria: [
      "Canvas renders without console errors.",
      "Orbit, zoom and pan respond with damping.",
      "Material differences are visually distinguishable.",
      "No React re-renders during animation.",
    ],
    status: "in-development",
    accent: "#6ee7b7",
    limitations: ["No GLB model yet: no licensed asset is available in public/models."],
  },
  {
    id: "EXP-002",
    slug: "02-materials-lighting",
    title: "Materials & Lighting",
    summary: "PBR roughness/metalness grid, physical materials, environment maps and shadows.",
    objective: "Experiment with PBR materials and lighting configurations.",
    description:
      "A roughness × metalness matrix of MeshStandardMaterial spheres next to MeshPhysicalMaterial samples (clearcoat, transmission). Reflections come from a procedural environment built with Lightformers, so no HDR file is downloaded. Three lighting presets combine directional and point lights with shadow maps.",
    technologies: ["three", "react-three-fiber", "drei"],
    implementation: [
      "Procedural environment map (drei Environment + Lightformer), no external HDR.",
      "Directional light with tuned shadow camera; point light accent.",
      "Lighting presets switched from accessible HTML controls.",
    ],
    expectedResult: "Clear visual reading of how roughness and metalness react to the same lighting, and how presets change mood.",
    validationCriteria: [
      "Roughness and metalness gradients read left→right and bottom→top.",
      "Shadows have no visible acne or peter-panning.",
      "Switching presets does not leak resources or drop frames noticeably.",
    ],
    status: "in-development",
    accent: "#fbbf24",
    limitations: [
      "Transmission sample reads almost black against the dark backdrop (physically correct, visually weak).",
      "Heaviest static scene in software rendering (~100 ms/frame on SwiftShader); real-GPU performance not verified.",
    ],
  },
  {
    id: "EXP-003",
    slug: "03-camera-animation",
    title: "Camera Animation",
    summary: "Cinematic camera moves: orbit, dolly, zoom, tracking and point-of-interest transitions.",
    objective: "Explore cinematic camera movement driven by GSAP.",
    description:
      "GSAP tweens the camera position, a look-at target and the field of view. A single camera rig applies lookAt every frame, so GSAP owns values and R3F owns rendering. Each shot is data (position, target, fov), which keeps moves comparable.",
    technologies: ["three", "react-three-fiber", "gsap"],
    implementation: [
      "Shots defined as data: position, target, fov, duration, ease.",
      "Dolly (position) vs zoom (fov) shown as separate shots.",
      "Orbit implemented by tweening an angle and deriving the position.",
      "Reduced motion: moves resolve instantly.",
    ],
    expectedResult: "Smooth, interruptible camera moves where dolly and zoom are visibly different.",
    validationCriteria: [
      "Interrupting a move mid-way starts the next without jumps.",
      "Dolly and zoom produce different perspective changes.",
      "prefers-reduced-motion removes animated travel.",
    ],
    status: "in-development",
    accent: "#93c5fd",
  },
  {
    id: "EXP-004",
    slug: "04-scroll-animation",
    title: "Scroll Animation",
    summary: "ScrollTrigger drives a 3D scene: scrubbed progress, pinning and HTML/WebGL sync.",
    objective: "Build a narrative where scroll controls the evolution of a 3D scene.",
    description:
      "ScrollTrigger maps document scroll to a normalized progress value stored in a ref. The scene reads that ref in useFrame and damps the camera along a curve. HTML sections animate with their own scrubbed timelines, and one section is pinned.",
    technologies: ["three", "react-three-fiber", "gsap", "scrolltrigger"],
    implementation: [
      "Scroll → progress ref (ScrollTrigger) → frame-loop interpolation (R3F).",
      "Camera follows a CatmullRom curve with frame-rate independent damping.",
      "Pinned section with its own scrubbed HTML timeline.",
      "All triggers created inside useGSAP and reverted on unmount.",
    ],
    expectedResult: "Scrolling forward and backward produces a continuous, reversible scene evolution in sync with the text.",
    validationCriteria: [
      "Scroll in both directions is reversible without jumps.",
      "Pinned section releases correctly at its end.",
      "Leaving the route removes all ScrollTriggers.",
      "Content remains readable without WebGL.",
    ],
    status: "in-development",
    accent: "#f472b6",
  },
  {
    id: "EXP-005",
    slug: "05-particles-shaders",
    title: "Particles & Shaders",
    summary: "BufferGeometry points animated by custom vertex and fragment shaders.",
    objective: "Explore particle systems and GLSL shaders.",
    description:
      "A Points object with a BufferGeometry of seeded positions. A ShaderMaterial animates every particle on the GPU (procedural motion in the vertex shader, soft round sprites in the fragment shader). Only uniforms change per frame.",
    technologies: ["three", "react-three-fiber", "glsl"],
    implementation: [
      "Attributes: position + per-particle random seed.",
      "Uniforms: time, speed, size, pixel ratio.",
      "Additive blending, depthWrite disabled.",
      "Particle count remounts the geometry so the old buffer is disposed.",
    ],
    expectedResult: "Fluid procedural motion with stable frame rate at the default particle count.",
    validationCriteria: [
      "No CPU work per particle per frame.",
      "Changing count does not grow GPU memory over repeated changes.",
      "Points scale correctly with device pixel ratio.",
    ],
    status: "in-development",
    accent: "#a78bfa",
  },
  {
    id: "EXP-006",
    slug: "06-scene-transitions",
    title: "Scene Transitions",
    summary: "GSAP-orchestrated transitions of camera, lighting, objects and morph targets.",
    objective: "Study transitions between scene states.",
    description:
      "Three scene states described as data. A GSAP timeline transitions camera, background, light colour/intensity, object visibility (scale) and a sphere→cube morph target. Interrupting a transition kills the running timeline and starts from current values.",
    technologies: ["three", "react-three-fiber", "gsap"],
    implementation: [
      "Scene states as data; one timeline per transition.",
      "THREE.Color channels tweened directly by GSAP.",
      "Morph target generated procedurally from the sphere geometry.",
    ],
    expectedResult: "Coherent transitions where all elements change in a choreographed order.",
    validationCriteria: [
      "Rapid clicking never leaves the scene in a mixed state.",
      "Morph is smooth without normal artifacts that break the read.",
      "Reduced motion applies states instantly.",
    ],
    status: "in-development",
    accent: "#34d399",
  },
  {
    id: "EXP-007",
    slug: "07-product-showcase",
    title: "Product Showcase",
    summary: "Studio-lit product with realistic materials, intro animation and HTML copy.",
    objective: "Develop a product presentation scene.",
    description:
      "A procedurally modelled bottle with glass (transmission) and metal materials, studio lighting through Lightformers and contact shadows. An intro timeline animates camera and product; rotation is user-controlled with limits; HTML copy and colourway controls live outside the canvas.",
    technologies: ["three", "react-three-fiber", "drei", "gsap"],
    implementation: [
      "Product built from lathe + cylinder geometries (no external asset).",
      "PresentationControls with polar/azimuth limits and snap-back.",
      "Intro timeline coordinating camera, product and HTML copy.",
    ],
    expectedResult: "A polished presentation where the product reads as a premium object and copy stays accessible.",
    validationCriteria: [
      "Glass and metal read as such under studio lighting.",
      "Rotation limits prevent showing unfinished angles.",
      "HTML copy is selectable and readable without WebGL.",
    ],
    status: "in-development",
    accent: "#e5e7eb",
    limitations: [
      "Liquid is opaque on purpose: transmissive objects are not visible through other transmissive objects in Three.js.",
      "Two transmission passes + spot shadows + contact shadows: 230–1100 ms/frame on SwiftShader. Real-GPU and mobile performance not verified.",
      "Rotation via drag is pointer-only; keyboard users have the 90° buttons.",
    ],
  },
  {
    id: "EXP-008",
    slug: "08-cinematic-storytelling",
    title: "Cinematic Storytelling",
    summary: "Scroll-driven chapters combining environment, light, camera and sequence.",
    objective: "Explore visual narrative by integrating previous techniques.",
    description:
      "Four chapters (dawn, noon, dusk, night) across a scrolling document. Scroll progress drives a camera path, sun position, light colours and fog; chapter text is real HTML synchronized with the scene.",
    technologies: ["three", "react-three-fiber", "drei", "gsap", "scrolltrigger"],
    implementation: [
      "Reuses the shared scroll-progress hook from EXP-004.",
      "Keyframed lighting interpolated per chapter in the frame loop.",
      "Instanced monoliths to keep draw calls low.",
    ],
    expectedResult: "A continuous narrative where scene mood and text evolve together.",
    validationCriteria: [
      "Chapter text and scene state stay in sync in both scroll directions.",
      "Draw calls stay low thanks to instancing.",
      "Narrative is understandable from HTML alone.",
    ],
    status: "in-development",
    accent: "#fb923c",
    limitations: ["White chapter text over the light dawn/noon sky relies on text-shadow; contrast not measured."],
  },
  {
    id: "EXP-009",
    slug: "09-cursor-lens",
    title: "Cursor Refraction Lens",
    summary: "A circular glass lens that follows the cursor, magnifying and refracting the scene with prism-like dispersion.",
    objective: "Reproduce a cursor-following optical lens (magnification, edge refraction, chromatic dispersion) over live WebGL content.",
    description:
      "The content scene (procedural typography or a test image, plus a 3D capsule) renders into a render target. A fullscreen ShaderMaterial pass then distorts it inside a circle around the damped pointer: a flat magnifier model applies uniform zoom with refraction confined to a narrow rim bevel, and 3 or 8 spectral taps produce the dispersion. No post-processing dependency.",
    technologies: ["three", "react-three-fiber", "drei", "glsl"],
    implementation: [
      "Content scene mounted with createPortal into its own Scene and rendered into a drei useFBO target (MSAA).",
      "Manual render loop: useFrame with priority 1 renders content → target, then the lens quad → screen.",
      "Pointer tracked by window listeners into a ref; lens position and radius damped in the frame loop (never React state).",
      "Lens shader: uniform zoom + quadratic bevel push at the rim, per-wavelength scaled displacement (spectral taps), antialiased rim with fwidth.",
      "Test images auto-discovered from public/textures/09-cursor-lens/ (and its git-ignored local/ folder) or loaded from disk.",
    ],
    expectedResult:
      "The lens follows the cursor smoothly; content inside is magnified, bent near the rim and shows colour fringes on high-contrast edges, comparable to the visual reference.",
    validationCriteria: [
      "Canvas renders without console errors in procedural and image modes.",
      "Lens follows the pointer with damping; idle autopilot when there is no pointer; static when reduced motion is on.",
      "Zoom dominates inside the lens; refraction is limited to the rim bevel; magnification, edge refraction, edge width and dispersion are independently controllable.",
      "Rim is antialiased at DPR 1 and 2; no visible seam at the lens edge besides the rim.",
      "Switching images and quality does not leak textures or render targets.",
    ],
    status: "in-development",
    accent: "#3b82f6",
    limitations: [
      "Only WebGL content is refracted: HTML text over the canvas is not affected.",
      "Image library is read when the page is rendered: in a production build, new images need a rebuild.",
      "Real-GPU and mobile performance not measured yet (one extra fullscreen pass, up to 8 taps inside the lens).",
    ],
  },
] as const satisfies readonly Experiment[];

export type ExperimentSlug = (typeof experiments)[number]["slug"];

export const statusLabels: Record<ExperimentStatus, string> = {
  planned: "Planned",
  "in-development": "In development",
  validated: "Validated",
};

export const technologyLabels: Record<Technology, string> = {
  three: "Three.js",
  "react-three-fiber": "R3F",
  drei: "Drei",
  gsap: "GSAP",
  scrolltrigger: "ScrollTrigger",
  glsl: "GLSL",
};

export function experimentRoute(slug: string): string {
  return `/experiments/${slug}`;
}

export function getExperiment(slug: ExperimentSlug): Experiment {
  const experiment = experiments.find((entry) => entry.slug === slug);
  if (!experiment) {
    // Unreachable with the typed slug, but keeps the contract explicit.
    throw new Error(`Experiment "${slug}" is not registered in src/data/experiments.ts`);
  }
  return experiment;
}

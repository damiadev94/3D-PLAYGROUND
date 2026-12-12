"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import {
  CatmullRomCurve3,
  MathUtils,
  Object3D,
  Vector3,
  type AmbientLight,
  type Color,
  type DirectionalLight,
  type Fog,
  type InstancedMesh,
  type MeshStandardMaterial,
  type PointLight,
  type PointsMaterial,
} from "three";
import type { ScrollProgress } from "@/hooks/useScrollProgress";
import { sampleKeyframes } from "./chapters";

const MONOLITH_COUNT = 70;
const STAR_COUNT = 1500;
const SUN_RADIUS = 30;

interface StorySceneProps {
  progress: RefObject<ScrollProgress>;
  reducedMotion: boolean;
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

/** Instanced monoliths: one draw call for the whole field. */
function MonolithField() {
  const meshRef = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) throw new Error("MonolithField: instanced mesh is not mounted.");
    const random = seededRandom(42);
    const dummy = new Object3D();
    for (let index = 0; index < MONOLITH_COUNT; index += 1) {
      const angle = random() * Math.PI * 2;
      // Keep a clear corridor around the centre for the camera path.
      const distance = 4 + random() * 22;
      const height = 0.8 + random() * 4.5;
      dummy.position.set(Math.cos(angle) * distance, height / 2, Math.sin(angle) * distance);
      dummy.rotation.set(0, random() * Math.PI, (random() - 0.5) * 0.12);
      dummy.scale.set(0.5 + random() * 0.6, height, 0.5 + random() * 0.6);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, MONOLITH_COUNT]} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#5b5550" roughness={0.85} />
    </instancedMesh>
  );
}

function createStarPositions(): Float32Array {
  const random = seededRandom(7);
  const positions = new Float32Array(STAR_COUNT * 3);
  for (let index = 0; index < STAR_COUNT; index += 1) {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(random() * 0.9); // upper hemisphere only
    const radius = 80;
    positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = radius * Math.cos(phi);
    positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  return positions;
}

export function StoryScene({ progress, reducedMotion }: StorySceneProps) {
  const skyRef = useRef<Color>(null);
  const fogRef = useRef<Fog>(null);
  const sunRef = useRef<DirectionalLight>(null);
  const ambientRef = useRef<AmbientLight>(null);
  const beaconLightRef = useRef<PointLight>(null);
  const beaconMaterialRef = useRef<MeshStandardMaterial>(null);
  const starsMaterialRef = useRef<PointsMaterial>(null);
  const smoothed = useRef(0);
  const lookTarget = useRef(new Vector3());

  const starPositions = useMemo(() => createStarPositions(), []);
  const cameraPath = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(0, 14, 34),
        new Vector3(-12, 9, 18),
        new Vector3(-6, 2.2, 8),
        new Vector3(5, 1.6, 6),
        new Vector3(2, 3.5, 12),
      ]),
    [],
  );
  const lookPath = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(0, 2, 0),
        new Vector3(0, 1, 0),
        new Vector3(2, 1.5, -2),
        new Vector3(0, 2, 0),
        new Vector3(0, 2.4, 0),
      ]),
    [],
  );

  useFrame((state, delta) => {
    const target = progress.current.value;
    smoothed.current = reducedMotion ? target : MathUtils.damp(smoothed.current, target, 3, delta);
    const p = smoothed.current;

    cameraPath.getPointAt(p, state.camera.position);
    lookPath.getPointAt(p, lookTarget.current);
    state.camera.lookAt(lookTarget.current);

    const { from, to, t } = sampleKeyframes(p);
    skyRef.current?.lerpColors(from.sky, to.sky, t);
    fogRef.current?.color.lerpColors(from.sky, to.sky, t);

    const sun = sunRef.current;
    if (sun) {
      sun.color.lerpColors(from.sun, to.sun, t);
      sun.intensity = MathUtils.lerp(from.sunIntensity, to.sunIntensity, t);
      const angle = MathUtils.lerp(from.sunAngle, to.sunAngle, t);
      sun.position.set(Math.cos(angle) * SUN_RADIUS, Math.sin(angle) * SUN_RADIUS, -8);
    }
    if (ambientRef.current) ambientRef.current.intensity = MathUtils.lerp(from.ambient, to.ambient, t);

    const beacon = MathUtils.lerp(from.beacon, to.beacon, t);
    if (beaconLightRef.current) beaconLightRef.current.intensity = beacon * 25;
    if (beaconMaterialRef.current) beaconMaterialRef.current.emissiveIntensity = beacon;
    if (starsMaterialRef.current) starsMaterialRef.current.opacity = MathUtils.lerp(from.stars, to.stars, t);
  });

  return (
    <>
      <color ref={skyRef} attach="background" args={["#8fa6c7"]} />
      <fog ref={fogRef} attach="fog" args={["#8fa6c7", 18, 70]} />
      <ambientLight ref={ambientRef} intensity={0.45} />
      <directionalLight
        ref={sunRef}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-far={80}
        shadow-bias={-0.0004}
      />

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial ref={starsMaterialRef} size={0.35} color="#ffffff" transparent opacity={0} depthWrite={false} fog={false} />
      </points>

      <MonolithField />

      {/* Beacon: the narrative anchor of the last chapter. */}
      <group position={[0, 0, 0]}>
        <mesh position-y={1.6} castShadow>
          <cylinderGeometry args={[0.25, 0.4, 3.2, 24]} />
          <meshStandardMaterial ref={beaconMaterialRef} color="#2a211a" emissive="#ffb35c" emissiveIntensity={0} roughness={0.5} />
        </mesh>
        <pointLight ref={beaconLightRef} position-y={3.6} color="#ffb35c" intensity={0} distance={18} decay={1.6} />
      </group>

      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[60, 64]} />
        <meshStandardMaterial color="#8a8079" roughness={1} />
      </mesh>
    </>
  );
}

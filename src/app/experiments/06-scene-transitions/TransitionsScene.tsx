"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import {
  Color,
  Vector3,
  type DirectionalLight,
  type Group,
  type Mesh,
  type MeshStandardMaterial,
  type SphereGeometry,
} from "three";
import { gsap, useGSAP } from "@/lib/gsap";
import { addCubeMorphTarget } from "./morph";
import { getSceneState, type ObjectGroupId, type SceneStateId } from "./sceneStates";

interface TransitionsSceneProps {
  stateId: SceneStateId;
  reducedMotion: boolean;
}

const ORIGIN = new Vector3(0, 0.6, 0);
const initialState = getSceneState("origin");

function tweenColor(timeline: gsap.core.Timeline, color: Color, hex: string, duration: number, position: number) {
  const target = new Color(hex);
  timeline.to(color, { r: target.r, g: target.g, b: target.b, duration }, position);
}

export function TransitionsScene({ stateId, reducedMotion }: TransitionsSceneProps) {
  const backgroundRef = useRef<Color>(null);
  const keyLightRef = useRef<DirectionalLight>(null);
  const coreRef = useRef<Mesh>(null);
  const coreGeometryRef = useRef<SphereGeometry>(null);
  const coreMaterialRef = useRef<MeshStandardMaterial>(null);
  const shardsRef = useRef<Group>(null);
  const pillarsRef = useRef<Group>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isFirstRun = useRef(true);
  const cameraTarget = useRef(new Vector3(...initialState.cameraPosition));

  // Build the morph target before the first transition reads morphTargetInfluences.
  useLayoutEffect(() => {
    const geometry = coreGeometryRef.current;
    const mesh = coreRef.current;
    if (!geometry || !mesh) throw new Error("Core mesh was not mounted.");
    addCubeMorphTarget(geometry);
    mesh.updateMorphTargets();
  }, []);

  // The camera follows a tweened target with lookAt at the origin.
  useFrame((state) => {
    state.camera.position.copy(cameraTarget.current);
    state.camera.lookAt(ORIGIN);
    if (!reducedMotion && shardsRef.current) {
      shardsRef.current.rotation.y += 0.003;
    }
  });

  useGSAP(
    () => {
      const background = backgroundRef.current;
      const keyLight = keyLightRef.current;
      const core = coreRef.current;
      const coreMaterial = coreMaterialRef.current;
      const groups: Record<Exclude<ObjectGroupId, "none">, Group | null> = {
        shards: shardsRef.current,
        pillars: pillarsRef.current,
      };
      if (!background || !keyLight || !core || !coreMaterial || !core.morphTargetInfluences) {
        throw new Error("TransitionsScene: scene objects are not mounted.");
      }

      // Interrupting kills the running timeline; the new one starts from current values.
      timelineRef.current?.kill();

      const target = getSceneState(stateId);
      const instant = reducedMotion || isFirstRun.current;
      isFirstRun.current = false;
      const time = (seconds: number) => (instant ? 0 : seconds);
      const influences = core.morphTargetInfluences;
      const morph = { value: influences[0] ?? 0 };

      const timeline = gsap.timeline({ defaults: { ease: "power2.inOut" } });

      // 1. Outgoing objects shrink away.
      for (const [groupId, group] of Object.entries(groups)) {
        if (!group || groupId === target.visibleGroup) continue;
        timeline.to(group.scale, { x: 0.001, y: 0.001, z: 0.001, duration: time(0.5), ease: "power2.in" }, 0);
      }

      // 2. Camera, background and lighting move together.
      timeline.to(cameraTarget.current, { x: target.cameraPosition[0], y: target.cameraPosition[1], z: target.cameraPosition[2], duration: time(1.6) }, time(0.2));
      tweenColor(timeline, background, target.background, time(1.4), time(0.2));
      tweenColor(timeline, keyLight.color, target.keyLightColor, time(1.4), time(0.2));
      tweenColor(timeline, coreMaterial.color, target.coreColor, time(1.4), time(0.2));
      timeline.to(keyLight, { intensity: target.keyLightIntensity, duration: time(1.4) }, time(0.2));

      // 3. The core morphs between sphere and cube.
      timeline.to(
        morph,
        {
          value: target.morph,
          duration: time(1.2),
          onUpdate: () => {
            influences[0] = morph.value;
          },
        },
        time(0.4),
      );

      // 4. Incoming objects grow in last.
      const incoming = target.visibleGroup === "none" ? null : groups[target.visibleGroup];
      if (incoming) {
        timeline.to(incoming.scale, { x: 1, y: 1, z: 1, duration: time(0.8), ease: "back.out(1.6)" }, time(1));
      }

      timelineRef.current = timeline;
    },
    { dependencies: [stateId, reducedMotion] },
  );

  return (
    <>
      <color ref={backgroundRef} attach="background" args={[initialState.background]} />
      <ambientLight intensity={0.25} />
      <directionalLight ref={keyLightRef} position={[4, 6, 4]} intensity={initialState.keyLightIntensity} color={initialState.keyLightColor} />
      <pointLight position={[-4, 2, -3]} intensity={10} color="#60a5fa" />

      <mesh ref={coreRef} position={ORIGIN.toArray()}>
        <sphereGeometry ref={coreGeometryRef} args={[1.2, 64, 48]} />
        <meshStandardMaterial ref={coreMaterialRef} color={initialState.coreColor} roughness={0.35} metalness={0.3} />
      </mesh>

      <group ref={shardsRef} position={ORIGIN.toArray()} scale={0.001}>
        {Array.from({ length: 14 }, (_, index) => {
          const angle = (index / 14) * Math.PI * 2;
          return (
            <mesh key={index} position={[Math.cos(angle) * 2.6, Math.sin(index * 1.7) * 0.6, Math.sin(angle) * 2.6]} rotation={[index, index * 0.5, 0]}>
              <tetrahedronGeometry args={[0.28]} />
              <meshStandardMaterial color="#f0abfc" roughness={0.2} metalness={0.6} flatShading />
            </mesh>
          );
        })}
      </group>

      <group ref={pillarsRef} scale={0.001}>
        {Array.from({ length: 6 }, (_, index) => {
          const angle = (index / 6) * Math.PI * 2;
          const height = 1.5 + (index % 3) * 0.8;
          return (
            <mesh key={index} position={[Math.cos(angle) * 3.2, height / 2 - 0.6, Math.sin(angle) * 3.2]}>
              <boxGeometry args={[0.45, height, 0.45]} />
              <meshStandardMaterial color="#6ee7b7" roughness={0.5} />
            </mesh>
          );
        })}
      </group>

      <mesh rotation-x={-Math.PI / 2} position-y={-0.6}>
        <circleGeometry args={[8, 64]} />
        <meshStandardMaterial color="#111318" roughness={1} />
      </mesh>
    </>
  );
}

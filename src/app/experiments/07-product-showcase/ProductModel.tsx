"use client";

import { Vector2 } from "three";
import type { Colorway } from "./colorways";

// Half-profiles revolved around Y by LatheGeometry (x = radius, y = height).
const bottleProfile = [
  [0, 0],
  [0.6, 0],
  [0.7, 0.04],
  [0.73, 0.18],
  [0.73, 1.22],
  [0.68, 1.4],
  [0.36, 1.54],
  [0.27, 1.6],
  [0.27, 1.74],
  [0, 1.74],
].map(([x, y]) => new Vector2(x, y));

const liquidProfile = [
  [0, 0.1],
  [0.6, 0.1],
  [0.65, 0.2],
  [0.65, 1.02],
  [0, 1.02],
].map(([x, y]) => new Vector2(x, y));

/** Fictional fragrance bottle built from primitives: no external asset or licence needed. */
export function ProductModel({ colorway }: { colorway: Colorway }) {
  return (
    <group>
      {/* Glass shell */}
      <mesh castShadow>
        <latheGeometry args={[bottleProfile, 96]} />
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.04}
          metalness={0}
          transmission={1}
          thickness={0.6}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.05}
          attenuationColor={colorway.liquid}
          attenuationDistance={4}
        />
      </mesh>

      {/*
        Liquid: deliberately NOT transmissive. Three.js renders the transmission
        pass with opaque objects only, so a transmissive liquid would be invisible
        through the transmissive glass.
      */}
      <mesh>
        <latheGeometry args={[liquidProfile, 64]} />
        <meshPhysicalMaterial color={colorway.liquid} roughness={0.15} clearcoat={0.6} emissive={colorway.liquid} emissiveIntensity={0.08} />
      </mesh>

      {/* Collar + cap */}
      <mesh position-y={1.78} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.08, 64]} />
        <meshStandardMaterial color={colorway.metal} metalness={1} roughness={colorway.metalRoughness} />
      </mesh>
      <mesh position-y={2.1} castShadow>
        <cylinderGeometry args={[0.36, 0.36, 0.56, 64]} />
        <meshStandardMaterial color={colorway.metal} metalness={1} roughness={colorway.metalRoughness} />
      </mesh>
    </group>
  );
}

"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color, type ShaderMaterial } from "three";
import { particleFragmentShader, particleVertexShader } from "./shaders";

interface ParticleFieldProps {
  count: number;
  speed: number;
  size: number;
}

/** Deterministic PRNG so the same count always produces the same field. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Spiral galaxy distribution: 3 arms, density concentrated at the centre. */
function createParticleAttributes(count: number): { positions: Float32Array; seeds: Float32Array } {
  const random = createRandom(count);
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const arms = 3;

  for (let index = 0; index < count; index += 1) {
    const radius = Math.pow(random(), 1.6) * 5.5;
    const armAngle = ((index % arms) / arms) * Math.PI * 2;
    const spin = radius * 0.9;
    const scatter = (random() - 0.5) * (0.35 + radius * 0.18);

    positions[index * 3] = Math.cos(armAngle + spin) * radius + scatter;
    positions[index * 3 + 1] = (random() - 0.5) * 0.4 * (1 - radius / 6);
    positions[index * 3 + 2] = Math.sin(armAngle + spin) * radius + (random() - 0.5) * (0.35 + radius * 0.18);
    seeds[index] = random();
  }

  return { positions, seeds };
}

/**
 * Points + BufferGeometry + ShaderMaterial. The CPU never touches individual
 * particles after creation: per frame, only uniforms change.
 * The parent remounts this component (key = count) so R3F disposes the old
 * geometry and material when the count changes.
 */
export function ParticleField({ count, speed, size }: ParticleFieldProps) {
  const materialRef = useRef<ShaderMaterial>(null);
  const { positions, seeds } = useMemo(() => createParticleAttributes(count), [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 0 },
      uPixelRatio: { value: 1 },
      uColorInner: { value: new Color("#ffd6a5") },
      uColorOuter: { value: new Color("#7c3aed") },
    }),
    // Stable object: values are written per frame, never recreated.
    [],
  );

  // Mutate through the material ref: values returned by hooks (the memoized
  // uniforms) must not be mutated (react-hooks/immutability).
  useFrame((state, delta) => {
    const live = materialRef.current?.uniforms;
    if (!live?.uTime || !live.uSize || !live.uPixelRatio) return;
    // Accumulate time so changing speed never makes the animation jump.
    live.uTime.value += delta * speed;
    live.uSize.value = size;
    live.uPixelRatio.value = state.viewport.dpr;
  });

  return (
    <points rotation-x={0.45}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

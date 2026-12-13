"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { SRGBColorSpace, TextureLoader, type Group, type Texture } from "three";
import { createProceduralTexture, PROCEDURAL_ASPECT } from "./contentTexture";
import type { ContentSource, ImageStatus } from "./lensTypes";

interface ContentSceneProps {
  source: ContentSource;
  showCapsule: boolean;
  reducedMotion: boolean;
  onImageStatus: (status: ImageStatus) => void;
}

/** Plane size (world units) that covers the viewport like CSS `object-fit: cover`. */
function coverSize(viewWidth: number, viewHeight: number, aspect: number): [number, number] {
  return viewWidth / viewHeight > aspect ? [viewWidth, viewWidth / aspect] : [viewHeight * aspect, viewHeight];
}

function Backdrop({ texture, aspect }: { texture: Texture; aspect: number }) {
  const viewport = useThree((state) => state.viewport);
  const [width, height] = coverSize(viewport.width, viewport.height, aspect);
  return (
    // Scale a unit plane instead of changing geometry args: no reallocation on resize.
    <mesh scale={[width, height, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function ProceduralBackdrop() {
  const texture = useMemo(() => createProceduralTexture(), []);
  // Imperatively created → disposed explicitly.
  useEffect(() => () => texture.dispose(), [texture]);
  return <Backdrop texture={texture} aspect={PROCEDURAL_ASPECT} />;
}

interface LoadedImage {
  texture: Texture;
  aspect: number;
}

/** Loads one image URL. Remounted (key = url) for each image, so state never mixes. */
function ImageBackdrop({ url, label, onStatus }: { url: string; label: string; onStatus: (status: ImageStatus) => void }) {
  const [loaded, setLoaded] = useState<LoadedImage | null>(null);

  useEffect(() => {
    let cancelled = false;
    let texture: Texture | null = null;
    new TextureLoader().load(
      url,
      (result) => {
        if (cancelled) {
          result.dispose();
          return;
        }
        const image = result.image as HTMLImageElement;
        result.colorSpace = SRGBColorSpace;
        result.anisotropy = 4;
        texture = result;
        setLoaded({ texture: result, aspect: image.naturalWidth / Math.max(image.naturalHeight, 1) });
        onStatus({ state: "ready", label });
      },
      undefined,
      (error) => {
        if (cancelled) return;
        const reason = error instanceof Error ? error.message : "the file could not be decoded";
        onStatus({ state: "error", message: `Could not load "${label}": ${reason}` });
      },
    );
    return () => {
      cancelled = true;
      texture?.dispose();
    };
  }, [url, label, onStatus]);

  return loaded ? <Backdrop texture={loaded.texture} aspect={loaded.aspect} /> : null;
}

function Capsule({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<Group>(null);
  const viewport = useThree((state) => state.viewport);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;
    group.rotation.y += delta * 0.35;
  });

  return (
    <group position={[viewport.width * 0.08, 0.05, 1.2]} rotation={[0, 0, 0.32]}>
      <group ref={groupRef}>
        <mesh>
          <capsuleGeometry args={[0.24, 0.62, 16, 48]} />
          <meshPhysicalMaterial
            color="#1d6bff"
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive="#0b3fa8"
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>
    </group>
  );
}

/** Everything the lens refracts. Rendered into the lens render target only. */
export function ContentScene({ source, showCapsule, reducedMotion, onImageStatus }: ContentSceneProps) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[-3, 4, 5]} intensity={2.4} />
      <pointLight position={[3, -1, 3]} intensity={6} color="#9cc3ff" />

      {source.kind === "procedural" ? (
        <ProceduralBackdrop />
      ) : (
        <ImageBackdrop key={source.image.url} url={source.image.url} label={source.image.label} onStatus={onImageStatus} />
      )}
      {showCapsule ? <Capsule reducedMotion={reducedMotion} /> : null}
    </>
  );
}

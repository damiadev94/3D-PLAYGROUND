"use client";

import { ContactShadows, Environment, Lightformer, PresentationControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { Vector3, type Group } from "three";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Colorway } from "./colorways";
import { ProductModel } from "./ProductModel";

interface ProductSceneProps {
  colorway: Colorway;
  /** Number of quarter turns requested from the HTML controls. */
  turns: number;
  reducedMotion: boolean;
  onIntroStart: () => void;
}

const LOOK_AT = new Vector3(0, 1.2, 0);
const FINAL_CAMERA = new Vector3(0, 1.5, 6.6);

export function ProductScene({ colorway, turns, reducedMotion, onIntroStart }: ProductSceneProps) {
  const camera = useThree((state) => state.camera);
  const productRef = useRef<Group>(null);
  const turntableRef = useRef<Group>(null);

  useFrame(() => {
    camera.lookAt(LOOK_AT);
  });

  // Intro: camera dollies in while the product rises and turns into its hero angle.
  useGSAP(
    () => {
      const product = productRef.current;
      if (!product) throw new Error("ProductScene: product group is not mounted.");
      onIntroStart();
      if (reducedMotion) {
        camera.position.copy(FINAL_CAMERA);
        return;
      }
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(camera.position, { x: 0, y: 2.6, z: 10 }, { x: FINAL_CAMERA.x, y: FINAL_CAMERA.y, z: FINAL_CAMERA.z, duration: 2.4 }, 0)
        .from(product.position, { y: -0.8, duration: 2 }, 0.2)
        .from(product.rotation, { y: -Math.PI * 0.75, duration: 2.6 }, 0.1);
    },
    // Intro runs once per mount by design.
    { dependencies: [] },
  );

  // Controlled rotation in quarter turns, from the HTML buttons.
  useGSAP(
    () => {
      const turntable = turntableRef.current;
      if (!turntable) return;
      gsap.to(turntable.rotation, {
        y: turns * (Math.PI / 2),
        duration: reducedMotion ? 0 : 1.1,
        ease: "power2.inOut",
        overwrite: true,
      });
    },
    { dependencies: [turns, reducedMotion] },
  );

  return (
    <>
      <color attach="background" args={["#e9e6e1"]} />
      <ambientLight intensity={0.2} />
      <spotLight position={[3, 6, 4]} angle={0.4} penumbra={0.8} intensity={60} castShadow shadow-bias={-0.0001} />

      {/* Studio: large softboxes rendered into the environment map. */}
      <Environment resolution={512}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1.5, 0]} rotation-y={Math.PI / 2} scale={[8, 2.5, 1]} />
        <Lightformer form="rect" intensity={2} position={[5, 1.5, 0]} rotation-y={-Math.PI / 2} scale={[8, 2.5, 1]} />
        <Lightformer form="circle" intensity={4} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={3} />
      </Environment>

      <PresentationControls
        global={false}
        cursor
        snap
        speed={1.2}
        polar={[-0.15, 0.25]}
        azimuth={[-Math.PI / 3, Math.PI / 3]}
      >
        <group ref={productRef}>
          <group ref={turntableRef}>
            <ProductModel colorway={colorway} />
          </group>
        </group>
      </PresentationControls>

      <ContactShadows position-y={0} opacity={0.45} scale={6} blur={2.6} far={2.5} resolution={512} />
    </>
  );
}

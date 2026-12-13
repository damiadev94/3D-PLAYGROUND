"use client";

import { useCallback, useEffect, useId, useState, type ChangeEvent } from "react";
import { ExperimentCanvas } from "@/components/canvas/ExperimentCanvas";
import { ControlPanel, OptionGroup, RangeControl } from "@/components/ui/ControlPanel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ContentScene } from "./ContentScene";
import { LensPass } from "./LensPass";
import {
  lensPresets,
  presetOptions,
  qualityOptions,
  type LensPresetId,
  type LensQuality,
  type LensSettings,
} from "./lensPresets";
import { LIBRARY_FOLDER, LOCAL_FOLDER, type ContentSource, type ImageStatus, type LensImage } from "./lensTypes";
import styles from "./lens.module.css";

const PROCEDURAL_ID = "procedural";
const CONTENT_BACKGROUND = "#d6dde8";
const ACCEPTED_TYPES = "image/png,image/jpeg,image/webp,image/avif";

const debugOptions = [
  { value: "off", label: "Off" },
  { value: "bevel", label: "Bevel map" },
] as const;
const capsuleOptions = [
  { value: "show", label: "Show" },
  { value: "hide", label: "Hide" },
] as const;

type DebugOption = (typeof debugOptions)[number]["value"];
type CapsuleOption = (typeof capsuleOptions)[number]["value"];

const originLabels: Record<LensImage["origin"], string> = {
  library: "Library",
  local: "Local",
  upload: "Uploaded",
};

interface CursorLensExperimentProps {
  /** Images discovered on the server in the public test folders. */
  images: readonly LensImage[];
}

export function CursorLensExperiment({ images }: CursorLensExperimentProps) {
  const reducedMotion = usePrefersReducedMotion();
  const selectId = useId();
  const fileId = useId();

  const [presetId, setPresetId] = useState<LensPresetId | null>("reference");
  const [settings, setSettings] = useState<LensSettings>(lensPresets.reference.settings);
  const [quality, setQuality] = useState<LensQuality>("3");
  const [debug, setDebug] = useState<DebugOption>("off");
  const [capsule, setCapsule] = useState<CapsuleOption>("show");
  const [sourceId, setSourceId] = useState<string>(PROCEDURAL_ID);
  const [upload, setUpload] = useState<LensImage | null>(null);
  const [imageStatus, setImageStatus] = useState<ImageStatus>({ state: "idle" });

  // Object URLs hold the file in memory until revoked: release the previous
  // upload when it is replaced and the current one on unmount.
  useEffect(() => {
    if (!upload) return;
    return () => URL.revokeObjectURL(upload.url);
  }, [upload]);

  const allImages = upload ? [...images, upload] : images;
  const selectedImage = allImages.find((image) => image.id === sourceId) ?? null;
  const source: ContentSource = selectedImage ? { kind: "image", image: selectedImage } : { kind: "procedural" };

  // Stable identity: ImageBackdrop's load effect depends on it.
  const handleImageStatus = useCallback((status: ImageStatus) => setImageStatus(status), []);

  const selectSource = (id: string, image: LensImage | null): void => {
    setSourceId(id);
    setImageStatus(image ? { state: "loading", label: image.label } : { state: "idle" });
  };

  const handleSelect = (event: ChangeEvent<HTMLSelectElement>): void => {
    const id = event.target.value;
    selectSource(id, allImages.find((image) => image.id === id) ?? null);
  };

  const handleFile = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    // Reset so choosing the same file again still fires `change`.
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setImageStatus({ state: "error", message: `"${file.name}" is not an image (${file.type || "unknown type"}).` });
      return;
    }
    const image: LensImage = {
      id: `upload:${file.name}:${file.lastModified}`,
      label: file.name,
      url: URL.createObjectURL(file),
      origin: "upload",
    };
    setUpload(image);
    selectSource(image.id, image);
  };

  const applyPreset = (id: LensPresetId): void => {
    setPresetId(id);
    setSettings(lensPresets[id].settings);
  };

  const updateSetting =
    (key: keyof LensSettings) =>
    (value: number): void => {
      setPresetId(null);
      setSettings((previous) => ({ ...previous, [key]: value }));
    };

  return (
    <div className={styles.stage}>
      <ExperimentCanvas
        label="A circular glass lens follows the pointer, magnifying and refracting the scene beneath it with rainbow colour fringes at its edge."
        camera={{ position: [0, 0, 6], fov: 35 }}
        dpr={[1, 1.5]}
      >
        <LensPass
          settings={settings}
          quality={quality}
          debug={debug === "bevel"}
          reducedMotion={reducedMotion}
          background={CONTENT_BACKGROUND}
        >
          <ContentScene
            source={source}
            showCapsule={capsule === "show"}
            reducedMotion={reducedMotion}
            onImageStatus={handleImageStatus}
          />
        </LensPass>
      </ExperimentCanvas>

      <ControlPanel label="Lens controls">
        <div className={styles.scroll}>
          <div className={styles.field}>
            <label htmlFor={selectId} className={styles.label}>
              Content
            </label>
            <select id={selectId} className={styles.select} value={sourceId} onChange={handleSelect}>
              <option value={PROCEDURAL_ID}>Procedural typography</option>
              {allImages.map((image) => (
                <option key={image.id} value={image.id}>
                  {originLabels[image.origin]}: {image.label}
                </option>
              ))}
            </select>
            <label htmlFor={fileId} className={styles.fileButton}>
              Load image from disk
            </label>
            <input id={fileId} type="file" accept={ACCEPTED_TYPES} className={styles.fileInput} onChange={handleFile} />
            <p className={styles.status} role="status" data-image-state={imageStatus.state}>
              {imageStatus.state === "loading" ? `Loading ${imageStatus.label}…` : null}
              {imageStatus.state === "ready" ? `Showing ${imageStatus.label}` : null}
              {imageStatus.state === "error" ? imageStatus.message : null}
              {imageStatus.state === "idle" && images.length === 0
                ? `Add images to public/${LIBRARY_FOLDER}/ (licensed) or public/${LOCAL_FOLDER}/ (not committed).`
                : null}
            </p>
          </div>

          <OptionGroup legend="Preset" options={presetOptions} value={presetId} onChange={applyPreset} />
          <RangeControl
            id="lens-radius"
            label="Radius"
            min={60}
            max={280}
            step={5}
            value={settings.radius}
            onChange={updateSetting("radius")}
            formatValue={(value) => `${value}px`}
          />
          <RangeControl
            id="lens-magnification"
            label="Magnification"
            min={1}
            max={2.5}
            step={0.05}
            value={settings.magnification}
            onChange={updateSetting("magnification")}
            formatValue={(value) => `${value.toFixed(2)}×`}
          />
          <RangeControl
            id="lens-refraction"
            label="Edge refraction"
            min={0}
            max={1}
            step={0.05}
            value={settings.refraction}
            onChange={updateSetting("refraction")}
            formatValue={(value) => value.toFixed(2)}
          />
          <RangeControl
            id="lens-bevel"
            label="Edge width"
            min={0.02}
            max={0.5}
            step={0.01}
            value={settings.bevelWidth}
            onChange={updateSetting("bevelWidth")}
            formatValue={(value) => `${Math.round(value * 100)}%`}
          />
          <RangeControl
            id="lens-dispersion"
            label="Dispersion"
            min={0}
            max={0.5}
            step={0.01}
            value={settings.dispersion}
            onChange={updateSetting("dispersion")}
            formatValue={(value) => value.toFixed(2)}
          />
          <RangeControl
            id="lens-rim"
            label="Rim & highlight"
            min={0}
            max={1}
            step={0.05}
            value={settings.rim}
            onChange={updateSetting("rim")}
            formatValue={(value) => value.toFixed(2)}
          />
          <RangeControl
            id="lens-follow"
            label="Follow speed"
            min={2}
            max={20}
            step={1}
            value={settings.followSpeed}
            onChange={updateSetting("followSpeed")}
          />
          <OptionGroup legend="Dispersion quality" options={qualityOptions} value={quality} onChange={setQuality} />
          <OptionGroup legend="3D capsule" options={capsuleOptions} value={capsule} onChange={setCapsule} />
          <OptionGroup legend="Debug" options={debugOptions} value={debug} onChange={setDebug} />
          {reducedMotion ? (
            <p className={styles.note}>Reduced motion is on: no inertia, no idle movement.</p>
          ) : null}
        </div>
      </ControlPanel>
    </div>
  );
}

import { CanvasTexture, SRGBColorSpace } from "three";

/**
 * Procedural backdrop drawn with the 2D canvas API (system fonts only: no
 * font file, no CDN — DEC-008). Designed to make lens distortion legible:
 * large high-contrast type, a fine grid, stripes and colour swatches.
 * The caller owns the returned texture and must dispose it.
 */

export const PROCEDURAL_WIDTH = 2048;
export const PROCEDURAL_HEIGHT = 1152;
export const PROCEDURAL_ASPECT = PROCEDURAL_WIDTH / PROCEDURAL_HEIGHT;

const FONT_STACK = 'system-ui, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO_STACK = 'ui-monospace, "Cascadia Mono", Consolas, monospace';

export function createProceduralTexture(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = PROCEDURAL_WIDTH;
  canvas.height = PROCEDURAL_HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("2D canvas context is not available: cannot draw the procedural backdrop.");
  }
  const w = PROCEDURAL_WIDTH;
  const h = PROCEDURAL_HEIGHT;

  // Cool, light studio gradient.
  const gradient = context.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, "#eef2f8");
  gradient.addColorStop(1, "#c7d2e2");
  context.fillStyle = gradient;
  context.fillRect(0, 0, w, h);

  // Fine grid.
  context.strokeStyle = "rgba(15, 30, 70, 0.09)";
  context.lineWidth = 2;
  for (let x = 0; x <= w; x += 64) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, h);
    context.stroke();
  }
  for (let y = 0; y <= h; y += 64) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(w, y);
    context.stroke();
  }

  // Black/white stripes: the best target to read refraction and fringes.
  const stripesX = w * 0.62;
  for (let index = 0; index < 18; index += 1) {
    context.fillStyle = index % 2 === 0 ? "#0b1220" : "#f8fafc";
    context.fillRect(stripesX + index * 22, h * 0.14, 22, h * 0.34);
  }

  // Colour swatches.
  const swatches = ["#ef4444", "#f59e0b", "#22c55e", "#06b6d4", "#2563eb", "#a855f7"];
  swatches.forEach((colour, index) => {
    context.fillStyle = colour;
    context.fillRect(stripesX + index * 66, h * 0.52, 60, 60);
  });

  // Concentric rings.
  context.strokeStyle = "#0b1220";
  context.lineWidth = 4;
  for (let ring = 1; ring <= 6; ring += 1) {
    context.beginPath();
    context.arc(w * 0.86, h * 0.72, ring * 26, 0, Math.PI * 2);
    context.stroke();
  }

  // Large display type.
  context.fillStyle = "#0b1530";
  context.textBaseline = "alphabetic";
  context.font = `600 210px ${FONT_STACK}`;
  context.fillText("Refraction", 96, h * 0.7);
  context.font = `300 150px ${FONT_STACK}`;
  context.fillText("through glass", 100, h * 0.86);

  // Small mono labels.
  context.font = `500 30px ${MONO_STACK}`;
  context.fillStyle = "#1d4ed8";
  context.fillText("● EXP-009 / CURSOR LENS", 100, 300);
  context.fillStyle = "#334155";
  context.fillText("MAGNIFICATION · EDGE REFRACTION · DISPERSION", 100, 350);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

import { Float32BufferAttribute, type BufferGeometry } from "three";

/**
 * Adds a "cube" morph target to a sphere geometry: each vertex is pushed along
 * its direction until it hits the cube surface (spherical → cubic projection).
 * Normals snap to the dominant axis so the cube shades as flat faces.
 */
export function addCubeMorphTarget(geometry: BufferGeometry): void {
  const position = geometry.getAttribute("position");
  const morphPositions = new Float32Array(position.count * 3);
  const morphNormals = new Float32Array(position.count * 3);

  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index);
    const y = position.getY(index);
    const z = position.getZ(index);
    const radius = Math.hypot(x, y, z);
    const absX = Math.abs(x);
    const absY = Math.abs(y);
    const absZ = Math.abs(z);
    const maxComponent = Math.max(absX, absY, absZ) || 1;
    // Scale so the cube's half-size is ~80% of the sphere radius (similar visual volume).
    const scale = (radius * 0.8) / maxComponent;

    morphPositions[index * 3] = x * scale;
    morphPositions[index * 3 + 1] = y * scale;
    morphPositions[index * 3 + 2] = z * scale;

    if (absX >= absY && absX >= absZ) morphNormals[index * 3] = Math.sign(x);
    else if (absY >= absZ) morphNormals[index * 3 + 1] = Math.sign(y);
    else morphNormals[index * 3 + 2] = Math.sign(z);
  }

  geometry.morphAttributes.position = [new Float32BufferAttribute(morphPositions, 3)];
  geometry.morphAttributes.normal = [new Float32BufferAttribute(morphNormals, 3)];
}

# Material quick reference

| Material | Lit | Cost | Typical use | Key params |
|---|---|---|---|---|
| MeshBasicMaterial | No | Lowest | UI, helpers, unlit art | color, map, transparent |
| MeshLambertMaterial | Diffuse | Low | Matte, mobile | color, emissive |
| MeshPhongMaterial | Diffuse + spec | Low | Legacy glossy | shininess |
| MeshStandardMaterial | PBR | Medium | Default for realism | roughness, metalness, envMapIntensity |
| MeshPhysicalMaterial | PBR+ | High | Glass, car paint, fabric | clearcoat, transmission, thickness, ior, sheen, attenuationColor |
| MeshToonMaterial | Stepped | Low | Stylised | gradientMap |
| ShaderMaterial | Custom | Varies | Effects | see `shader-development` |

## PBR reading grid (EXP-002)
- Roughness 0 → mirror-like; 1 → fully diffuse.
- Metalness 0 → dielectric (plastic, stone); 1 → metal (colour tints reflections). Values in between are rarely physical; use them for wear masks.

## Transmission notes
- Any transmissive material triggers an extra opaque render pass per frame.
- `thickness` + `attenuationColor/Distance` give coloured glass without textures.
- Combine with `clearcoat` for a crisp highlight (EXP-007).
- Transmissive objects are **not visible through other transmissive objects** (the transmission pass renders opaque objects only). Liquid inside glass must be opaque (EXP-007).

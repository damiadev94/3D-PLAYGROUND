# Asset management

## Organisation
```
public/
├── ASSETS.md                 # licence/attribution register (mandatory)
├── models/<experiment-slug>/ # .glb
├── textures/<experiment-slug>/
├── images/                   # previews, fallbacks
└── fonts/                    # self-hosted fonts (only if licensed for web)
```
Folders are created when the first asset arrives (none exist yet). Shared assets go to `.../shared/` at the second consumer.

## Formats
| Type | Preferred | Notes |
|---|---|---|
| Models | GLB (glTF 2.0 binary) | Draco or Meshopt compression |
| Textures | KTX2 (Basis), WebP, PNG for data maps when needed | Power-of-two, ≤ 2048 by default |
| Environments | Procedural (Lightformer) → `.hdr` ≤ 1k | HDR only when procedural is insufficient |
| Fonts | WOFF2 | Licence must allow web embedding |
| Preview images | WebP/AVIF, ≤ 1280 px wide | For index cards |

## Naming
kebab-case, descriptive, no spaces or accents: `bottle-halo.glb`, `ground-rock_albedo.ktx2` (suffix map type: `_albedo`, `_normal`, `_orm`, `_emissive`).

## Optimisation
Follow the `3d-asset-pipeline` skill: apply transforms, merge, decimate to screen size, compress, measure size/triangles/texture memory and record in the experiment README.

## Licences and attribution
Every file in `public/` (except code-generated files) needs a row in `public/ASSETS.md`: path, source URL, author, licence, attribution text, date, modifications. Allowed: own work, CC0, CC-BY (with attribution shown in the experiment info), purchased licences permitting web use. Not allowed: unknown origin, "free for personal use", ripped game/film assets.

## Import procedure
1. Check licence → 2. optimise → 3. place under the right folder → 4. add `ASSETS.md` row → 5. load with drei under Suspense → 6. run E2E and check network panel → 7. note metrics in README.

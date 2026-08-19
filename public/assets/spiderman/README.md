# Spider-hero character assets

`spiderman-hanging.png` and `spiderman-standing.png` are the current
character art — an original "UK"-branded robot-hero design (not Marvel's
Spider-Man), split from a single combined render. Both are wired up in
`src/components/SpiderScrollExperience.tsx` via `HANGING_IMAGE_SRC` /
`STANDING_IMAGE_SRC` near the top of the file. Set either back to `null`
to fall back to the built-in placeholder SVG.

## Current files

| File                      | Pose                                    | Size      |
|----------------------------|------------------------------------------|-----------|
| `spiderman-hanging.png`   | Upside-down, hanging from a web/thread   | 768×1024  |
| `spiderman-standing.png`  | Upright, arms-crossed standing pose      | 768×1024  |

These are genuinely alpha-transparent. The original renders were on a
solid near-black background; they were cut out with an AI segmentation
model (not a color/chroma key — a simple color-based cutout was tried
first and failed, since the suit's own dark armor plating is the same
near-black family as the backdrop and got eaten along with it). No CSS
masking trick is needed or applied.

## If you swap in different art later

- Prefer real alpha-transparent PNG/WEBP so no extra processing is
  needed.
- Keep both poses visually consistent (same character/palette) since
  they crossfade into each other near the bottom of the page.
- Match `IMAGE_ASPECT` in the component to the new art's aspect ratio if
  it differs from 3:4.
- At least ~512px on the long edge (it's scaled up on large desktops).
- If it's a licensed/copyrighted character (e.g. actual Spider-Man
  artwork), confirm you have the rights to use it on a public commercial
  site before wiring it in — see the conversation history for why the
  original request steered away from Marvel's IP.

## Wiring it up

In `SpiderScrollExperience.tsx`:

```ts
const HANGING_IMAGE_SRC = "/assets/spiderman/spiderman-hanging.png";
const STANDING_IMAGE_SRC = "/assets/spiderman/spiderman-standing.png";
```

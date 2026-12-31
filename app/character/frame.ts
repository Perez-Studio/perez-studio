import type { Rig } from "./rig";

// How much of the square picture the home page shows: the top strip, where he
// peeks over the edge. Matches the aspect-[2.35] box in WavingCharacter.
export const PEEK = 2.35;

// Sizes the drawing. The camera always frames a square; a wider box shows its top.
export function fit(rig: Rig, width: number, height: number, density: number) {
  rig.R.setPixelRatio(density);
  rig.R.setSize(width, height, false);
  rig.cam.aspect = 1;
  rig.cam.setViewOffset(width, width, 0, 0, width, height);
}

import { waving } from "./poses";
import type { Pose } from "./rig";

// One wave hello, as a pose for each moment. It starts and ends exactly on the
// still picture, so swapping between the two never shows.
export const WAVE_SECONDS = 3.8;

const smooth = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const swing = (time: number, perSecond: number) => Math.sin(time * perSecond * Math.PI * 2);
const blinkAt = (time: number, middle: number) => Math.max(0, 1 - Math.abs(time - middle) / 0.09);

export function waveAt(seconds: number): { pose: Pose; blink: number; breath: number } {
  const time = Math.min(WAVE_SECONDS, Math.max(0, seconds));
  const strength = smooth(0, 0.45, time) * (1 - smooth(WAVE_SECONDS - 0.9, WAVE_SECONDS, time));
  const side = strength * swing(time, 1.7);
  const { R: hand } = waving;
  return {
    pose: {
      ...waving,
      roll: Number(waving.roll) + strength * 2 * swing(time, 0.85),
      R: { ...hand, rz: (hand.rz ?? 0) + 17 * side, x: (hand.x ?? 0) + 0.13 * side },
    },
    blink: Math.max(blinkAt(time, 0.7), blinkAt(time, 2.9)),
    breath: strength * swing(time, 0.25),
  };
}

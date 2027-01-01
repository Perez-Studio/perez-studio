import { describe, expect, it } from "bun:test";
import { callMe, waving } from "./poses";
import { inSlices, isSoftware } from "./stage";
import { WAVE_SECONDS, waveAt } from "./wave";

describe("the wave", () => {
  it("starts and ends exactly on the still picture", () => {
    for (const time of [0, WAVE_SECONDS, WAVE_SECONDS + 5]) {
      const { pose, blink, breath } = waveAt(time);
      expect(pose.roll).toBeCloseTo(Number(waving.roll), 6);
      expect(pose.R.rz).toBeCloseTo(waving.R.rz ?? 0, 6);
      expect(pose.R.x).toBeCloseTo(waving.R.x ?? 0, 6);
      expect(blink).toBe(0);
      expect(breath).toBeCloseTo(0, 6);
    }
  });

  it("swings the hand both ways, smoothly", () => {
    const turns = Array.from(
      { length: WAVE_SECONDS * 60 },
      (_, i) => waveAt(i / 60).pose.R.rz ?? 0,
    );
    const rest = waving.R.rz ?? 0;
    expect(Math.max(...turns)).toBeGreaterThan(rest + 12);
    expect(Math.min(...turns)).toBeLessThan(rest - 12);
    const steps = turns.slice(1).map((turn, i) => Math.abs(turn - (turns[i] ?? turn)));
    expect(Math.max(...steps)).toBeLessThan(4);
  });

  it("lasts under 5 seconds, so it needs no pause button", () => {
    expect(WAVE_SECONDS).toBeLessThan(5);
  });
});

describe("inSlices", () => {
  it("lets the page breathe between slices and returns the result", async () => {
    function* work() {
      for (let i = 0; i < 6; i++) {
        const until = performance.now() + 3;
        while (performance.now() < until);
        yield undefined;
      }
      return "done";
    }
    let breaths = 0;
    const timer = setInterval(() => breaths++, 0);
    expect(await inSlices(work())).toBe("done");
    clearInterval(timer);
    expect(breaths).toBeGreaterThan(0);
  });
});

it("tells software drawing from a real graphics chip", () => {
  for (const name of [
    "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)",
    "llvmpipe (LLVM 15.0.7, 256 bits)",
    "ANGLE (Microsoft, Microsoft Basic Render Driver Direct3D11)",
  ]) {
    expect(isSoftware(name)).toBe(true);
  }
  for (const name of ["Apple GPU", "ANGLE (NVIDIA, GeForce RTX 3060)", "Adreno (TM) 740"]) {
    expect(isSoftware(name)).toBe(false);
  }
});

it("never swings the call-me thumb, which would stretch the skin beside it", () => {
  expect([callMe.L.to, callMe.L.ti]).toEqual([0, 0]);
});

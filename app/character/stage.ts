import { fit } from "./frame";
import { buildGeometry, create, type Rig } from "./rig";
import { WAVE_SECONDS, waveAt } from "./wave";

type Character = { rig: Rig; canvas: HTMLCanvasElement };

// Built once and kept, so coming back to the home page is instant.
let built: Promise<Character> | undefined;

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const breathe = () => new Promise((resolve) => setTimeout(resolve));

// Runs slow work a few milliseconds at a time, so the page keeps responding.
export async function inSlices<Result>(work: Generator<undefined, Result>): Promise<Result> {
  for (;;) {
    const pause = performance.now() + 6;
    while (performance.now() < pause) {
      const step = work.next();
      if (step.done) return step.value;
    }
    await breathe();
  }
}

// Chrome can offer WebGL without a graphics chip even when asked not to.
function drawsInSoftware(context: WebGL2RenderingContext): boolean {
  const names = context.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(context.getParameter(names?.UNMASKED_RENDERER_WEBGL ?? context.RENDERER));
  return isSoftware(renderer);
}

export const isSoftware = (renderer: string) =>
  /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);

async function build(): Promise<Character> {
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 size-full";
  canvas.setAttribute("aria-hidden", "true");
  // Without a real graphics chip the wave would stutter, so the still stays.
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    failIfMajorPerformanceCaveat: true,
  });
  if (!context || drawsInSoftware(context)) throw new Error("There is no graphics chip to use.");
  const rig = create(canvas, await inSlices(buildGeometry()));
  await breathe();
  rig.R.compile(rig.scene, rig.cam);
  await breathe();
  return { rig, canvas };
}

// Puts the live character over the still picture in `box`, then waves each time
// it comes into view or the pointer reaches it. Ends when `signal` aborts.
export async function bringToLife(box: HTMLElement, signal: AbortSignal) {
  built ??= build();
  const { rig, canvas } = await built;
  // The still rises into place first.
  await Promise.allSettled(box.getAnimations({ subtree: true }).map((motion) => motion.finished));
  if (signal.aborted) return;

  let frame = 0;
  let visible = false;
  const draw = (seconds: number) => {
    const { pose, blink, breath } = waveAt(seconds);
    rig.apply(pose, { blink, breath });
    rig.render();
  };
  const wave = () => {
    if (frame || !visible || calm()) return;
    const start = performance.now();
    const next = (now: number) => {
      const seconds = (now - start) / 1000;
      const done = !visible || seconds >= WAVE_SECONDS;
      draw(done ? 0 : seconds);
      frame = done ? 0 : requestAnimationFrame(next);
    };
    frame = requestAnimationFrame(next);
  };

  const resized = new ResizeObserver(() => {
    fit(rig, box.clientWidth, box.clientHeight, Math.min(devicePixelRatio, 2));
    draw(0);
  });
  const seen = new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? false;
      wave();
    },
    { threshold: 0.6 },
  );
  const leave = () => {
    cancelAnimationFrame(frame);
    resized.disconnect();
    seen.disconnect();
    canvas.remove();
    delete box.dataset.live;
  };

  fit(rig, box.clientWidth, box.clientHeight, Math.min(devicePixelRatio, 2));
  draw(0);
  box.append(canvas);
  box.dataset.live = "";
  resized.observe(box);
  seen.observe(box);
  box.addEventListener("pointerenter", wave, { signal });
  signal.addEventListener("abort", leave, { once: true });
  // The browser can take the graphics away. The still comes back, and the next visit rebuilds.
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      built = undefined;
      leave();
    },
    { signal, once: true },
  );
}

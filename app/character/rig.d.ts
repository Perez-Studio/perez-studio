import type { BufferGeometry, PerspectiveCamera, Scene, WebGLRenderer } from "three";

// A hand: whether it shows (on), where it is, how it turns and how each finger curls.
export type Hand = Record<string, number>;
export type Prop = { k: "laptop" } & Record<string, number | string>;
// Every other value is a number, such as yaw, mouth width or eye openness.
export type Pose = { L: Hand; R: Hand; props: Prop[] } & Record<string, number | Hand | Prop[]>;

export type Shapes = Record<
  "head" | "hair" | "ear" | "hand" | "tongue" | "torso" | "neck",
  BufferGeometry
>;

export type Rig = {
  R: WebGLRenderer;
  scene: Scene;
  cam: PerspectiveCamera;
  apply(pose: Pose, extra?: { blink?: number; breath?: number }): void;
  render(): void;
};

// `fine` gives the hair more detail, for large still pictures. `thumb` is where
// the thumb is built: "out" suits poses where it stands away from the palm.
export function buildGeometry(options?: {
  fine?: boolean;
  thumb?: "rest" | "out";
}): Generator<undefined, Shapes>;
export function create(canvas: HTMLCanvasElement, shapes: Shapes): Rig;

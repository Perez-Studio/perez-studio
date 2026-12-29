import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Glob } from "bun";
import { THEME_COLOR } from "../lib/mode";

const APP = join(import.meta.dir, "..");
const css = readFileSync(join(APP, "styles/tokens.css"), "utf8");
const sides = { light: 0, dark: 1 } as const;
type Side = keyof typeof sides;

function token(name: string, side: Side): string {
  const value = css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1];
  if (!value) throw new Error(`No token --${name}`);
  const colors = value.match(/#[0-9a-f]+/gi) ?? [];
  const color = colors[value.startsWith("light-dark(") ? sides[side] : 0] ?? "";
  const hex = color.slice(1);
  return `#${hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex}`;
}

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe.each(["light", "dark"] as const)("contrast in %s mode", (side) => {
  it.each([
    ["text", "page", 4.5],
    ["text", "surface", 4.5],
    ["text", "raised", 4.5],
    ["text", "selected", 4.5],
    ["text-quiet", "page", 4.5],
    ["text-quiet", "surface", 4.5],
    ["text-quiet", "well", 4.5],
    ["panel-text", "panel", 4.5],
    ["panel-quiet", "panel", 4.5],
    ["panel-ghost", "panel", 4.5],
    ["panel-button-text", "panel-text", 4.5],
    ["art-paper-text", "art-paper", 4.5],
    ["art-editor-text", "art-editor", 4.5],
    // Not text: focus rings, the heart and field borders.
    ["focus", "page", 3],
    ["focus", "surface", 3],
    ["heart", "surface", 3],
    ["control-line", "page", 3],
  ])("%s on %s is at least %d:1", (front, back, least) => {
    expect(contrast(token(front, side), token(back, side))).toBeGreaterThanOrEqual(least);
  });
});

describe("tokens", () => {
  const files = [...new Glob("**/*.{ts,tsx,css}").scanSync(APP)].filter(
    (file) => !file.includes(".test."),
  );
  const read = (file: string) => readFileSync(join(APP, file), "utf8");

  it("are the only place with color values", () => {
    const color = /(?<![\w&])#[0-9a-f]{3,8}(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab)\(/i;
    const allowed = ["styles/tokens.css", "lib/mode.ts", "components/DesignAndCode.tsx"];
    expect(color.test("bg-[#cc3a1e]")).toBe(true);
    expect(files.filter((file) => !allowed.includes(file) && color.test(read(file)))).toEqual([]);
  });

  it("match the browser toolbar colors", () => {
    expect<string>(THEME_COLOR.light).toBe(token("page", "light"));
    expect<string>(THEME_COLOR.dark).toBe(token("page", "dark"));
  });

  it("each exist when Tailwind points at one", () => {
    const names = [...read("styles/app.css").matchAll(/var\(--([\w-]+)\)/g)].map((m) => m[1]);
    expect(names.length).toBeGreaterThan(20);
    for (const name of names) expect(css).toContain(`--${name}:`);
  });

  it("make inline styles unnecessary, since the security policy blocks them", () => {
    expect(files.filter((file) => /\sstyle=\{/.test(read(file)))).toEqual([]);
  });
});

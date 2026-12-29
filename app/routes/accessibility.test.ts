import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import type axeCore from "axe-core";
import { JSDOM } from "jsdom";
import { html } from "../../test/site";
import { projects } from "../content/projects";
import { site } from "../content/site";

// Checks the HTML the server sends. Contrast needs real layout, so
// app/styles/tokens.test.ts covers that.
const pages = [
  "/",
  "/projects",
  "/projects?kind=apps",
  ...projects.map((project) => `/projects/${project.slug}`),
  "/about",
  "/contact",
  "/nope",
];

// axe expects to run inside a page, so one jsdom window stands in for it.
const names = ["window", "document", "Node", "Element", "HTMLElement", "NodeList", "navigator"];
const globals = globalThis as Record<string, unknown>;
const before = names.map((name) => [name, Object.getOwnPropertyDescriptor(globals, name)] as const);
const { window } = new JSDOM("<!doctype html><html></html>");
let axe: typeof axeCore;

function load(markup: string): Document {
  const parsed = new window.DOMParser().parseFromString(markup, "text/html");
  window.document.replaceChild(
    window.document.adoptNode(parsed.documentElement),
    window.document.documentElement,
  );
  return window.document;
}

async function problems(markup: string): Promise<string[]> {
  const results = await axe.run(load(markup), { rules: { "color-contrast": { enabled: false } } });
  return results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(", ")}`);
}

beforeAll(async () => {
  const source = window as unknown as Record<string, unknown>;
  for (const name of names) {
    const value = name === "window" ? window : source[name];
    Object.defineProperty(globals, name, { value, configurable: true, writable: true });
  }
  axe = (await import("axe-core")).default;
});

afterAll(() => {
  for (const [name, descriptor] of before) {
    if (descriptor) Object.defineProperty(globals, name, descriptor);
    else delete globals[name];
  }
});

it("notices a planted problem", async () => {
  const markup = '<html lang="en"><title>x</title><main><h1>x</h1><button></button></main></html>';
  expect((await problems(markup)).join()).toContain("button-name");
});

describe.each(pages)("%s", (path) => {
  it("has no accessibility problems", async () => {
    expect(await problems(await html(path))).toEqual([]);
  });

  it("has one h1 and never skips a heading level", async () => {
    const page = load(await html(path));
    const levels = [...page.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => Number(h.tagName[1]));
    expect(levels[0]).toBe(1);
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    for (const [i, level] of levels.entries()) {
      expect(level - (levels[i - 1] ?? level)).toBeLessThanOrEqual(1);
    }
  });

  it("has the skip link, the menu and every footer link by name", async () => {
    const page = load(await html(path));
    const skip = page.querySelector("a");
    expect(page.querySelector(skip?.getAttribute("href") ?? "")?.tagName).toBe("MAIN");
    const text = (selector: string) =>
      [...page.querySelectorAll(selector)].map((el) => el.textContent?.trim());
    expect(text("header a")).toEqual([site.name, ...site.nav.links.map((l) => l.label)]);
    expect(text("footer li a")).toEqual([
      ...site.nav.links.map((l) => l.label),
      ...site.footer.profiles.map((p) => p.name),
    ]);
    expect(text("fieldset legend, fieldset label")).toEqual([
      "Appearance",
      "Light",
      "Dark",
      "Auto",
    ]);
  });
});

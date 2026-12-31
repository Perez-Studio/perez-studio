import { describe, expect, it } from "bun:test";
import { Glob } from "bun";
import { get, html, http, SITE } from "../../test/site";
import { about } from "../content/about";
import { contact } from "../content/contact";
import { home, ideaBox } from "../content/home";
import { projects } from "../content/projects";
import { toolkit } from "../content/tools";
import { PAGES } from "../lib/seo";

const toHtml = (text: string) => text.replaceAll("&", "&amp;");
const send = (idea: string) =>
  html("/contact", { method: "POST", body: new URLSearchParams({ idea }) });

describe("/", () => {
  it("shows only the featured projects", async () => {
    const page = await html("/");
    for (const project of projects) {
      expect(page.includes(project.tag)).toBe(project.featured);
    }
  });
});

describe("the character", () => {
  it("is a still picture in the server's HTML on Home, About and Contact", async () => {
    for (const [path, alt] of [
      ["/", home.character],
      ["/about", about.character],
      ["/contact", contact.character],
    ] as const) {
      expect(await html(path)).toContain(`alt="${alt}"`);
    }
  });

  it("waves on Home's About card too", async () => {
    const [, card] = (await html("/")).split(`aria-label="${home.halves.about}"`);
    expect(card?.split("</a>")[0]).toContain("character-hello");
  });

  it("starts fully below the line, so no hair shows before he rises", async () => {
    const [sheet] = [...new Glob("root-*.css").scanSync("build/client/assets")];
    const css = await (await get(`/assets/${sheet}`)).text();
    expect(css).toMatch(/@keyframes rise\{(0%|from)\{transform:translateY\(100%\)\}\}/);
  });

  it("never makes a page wait for the 3D code", async () => {
    const [stage] = [...new Glob("stage-*.js").scanSync("build/client/assets")];
    expect(stage).toBeDefined();
    for (const path of ["/", "/about"]) expect(await html(path)).not.toContain("stage-");
    const code = await get(`/assets/${stage}`, { headers: { "Accept-Encoding": "gzip" } });
    // In bytes, compressed. three.js is most of it.
    expect((await code.arrayBuffer()).byteLength).toBeLessThan(200_000);
  });
});

describe("/about", () => {
  it("has every job, certificate, tool and place in the server's HTML", async () => {
    const page = await html("/about");
    const names = [
      ...about.experience.jobs,
      ...about.education.entries,
      ...about.places.list,
      ...about.values.list,
      ...toolkit,
    ].map((item) => item.name);
    for (const name of names) expect(page).toContain(toHtml(name));
    expect(page).toContain('id="experience"');
  });
});

describe("/contact", () => {
  it("links to the plain address", async () => {
    expect(await html("/contact")).toContain(`href="mailto:${contact.email}"`);
  });

  it("starts the email with the visitor's idea", async () => {
    const page = await send("a campaign site.");
    expect(page).toContain(encodeURIComponent("I’m building a campaign site. "));
    expect(page).toContain(contact.note("a campaign site"));
  });

  it("treats the idea as text, never as HTML", async () => {
    expect(await send("<img src=x onerror=alert(1)>")).not.toContain("<img src=x");
  });

  it("works with an empty box", async () => {
    expect(await send("  ")).toContain(`href="mailto:${contact.email}"`);
  });
});

it("ends every page except Contact with the idea box", async () => {
  for (const path of ["/", "/projects", "/projects/admiral", "/about"]) {
    expect(await html(path)).toContain(ideaBox.help);
  }
  expect(await html("/contact")).not.toContain(ideaBox.help);
});

it("offers photos in several sizes, and every size exists", async () => {
  for (const path of ["/", "/projects", "/projects/hispanic-heritage-month", "/about"]) {
    const sets = [...(await html(path)).matchAll(/ srcSet="([^"]+)"/gi)];
    expect(sets.length).toBeGreaterThan(1);
    for (const [, set] of sets) {
      const files = (set ?? "").split(", ").map((item) => item.split(" ")[0] ?? "");
      expect(files.length).toBeGreaterThan(1);
      for (const file of files) expect((await get(file)).status).toBe(200);
    }
  }
});

it("only uses images that exist", async () => {
  for (const path of ["/", "/about", "/projects"]) {
    const sources = [...(await html(path)).matchAll(/<img[^>]* src="([^"]+)"/g)];
    expect(sources.length).toBeGreaterThan(3);
    for (const [, src] of sources) expect((await get(src ?? "")).status).toBe(200);
  }
});

// The proxy in front of the server handles HTTPS, so requests arrive as http://
// while the browser names the https:// address it is on.
describe("the idea box behind an HTTPS proxy", () => {
  const post = (origin: string) =>
    http("/contact", {
      method: "POST",
      headers: { Origin: origin },
      body: new URLSearchParams({ idea: "a test" }),
    });

  it("accepts the site's own form", async () => {
    const response = await post(SITE);
    expect(response.status).toBe(200);
    expect(await response.text()).toContain(encodeURIComponent("a test"));
  });

  it("refuses forms on other sites", async () => {
    expect((await post("https://elsewhere.test")).status).toBe(400);
  });
});

// One character outside the main font file makes browsers fetch another whole file.
it("only uses characters from the main font file", async () => {
  const css = await Bun.file(require.resolve("@fontsource-variable/inter/opsz.css")).text();
  const face = css.split("@font-face").find((rule) => rule.includes("inter-latin-opsz-normal"));
  const ranges = [...(face ?? "").matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/gi)].map(
    ([, from = "", to = from]) => [Number.parseInt(from, 16), Number.parseInt(to, 16)] as const,
  );
  expect(ranges.length).toBeGreaterThan(5);
  for (const path of PAGES) {
    const text = (await html(path)).replace(/<script[\s\S]*?<\/script>|<[^>]+>/g, "");
    const missing = [...new Set(text)].filter((character) => {
      const code = character.codePointAt(0) ?? 0;
      return !ranges.some(([from, to]) => code >= from && code <= to);
    });
    expect({ path, missing }).toEqual({ path, missing: [] });
  }
});

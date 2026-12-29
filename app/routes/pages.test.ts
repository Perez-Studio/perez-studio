import { describe, expect, it } from "bun:test";
import { get, html, http, SITE } from "../../test/site";
import { about } from "../content/about";
import { contact } from "../content/contact";
import { ideaBox } from "../content/home";
import { projects } from "../content/projects";
import { toolkit } from "../content/tools";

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

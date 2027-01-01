import { describe, expect, it } from "bun:test";
import { get, html } from "../../test/site";
import { nextProject, projects } from "../content/projects";

const toHtml = (text: string) => text.replaceAll("&", "&amp;");

describe("/projects", () => {
  it("lists every project with its year", async () => {
    const page = await html("/projects");
    expect(page).toContain("<title>Projects – Kevin Perez</title>");
    expect(page).toContain("4 projects");
    for (const project of projects) {
      expect(page).toContain(project.tag);
      expect(page).toContain(`>${project.year}</span>`);
    }
  });

  it("filters on the server, so a filtered list can be linked to", async () => {
    const page = await html("/projects?kind=websites");
    expect(page).toContain("1 project<");
    expect(page).toContain("A website its team can run themselves");
    expect(page).not.toContain("A Mac app for Claude Code");
    expect(page).toMatch(/<a[^>]*aria-current="true"[^>]*href="\/projects\?kind=websites"/);
  });
});

describe.each(projects)("/projects/$slug", (project) => {
  it("has its whole story in the server's HTML", async () => {
    const page = await html(`/projects/${project.slug}`);
    expect(page).toContain(`<title>${project.name} – Kevin Perez</title>`);
    expect(page).toContain(`>${project.name}</h1>`);
    for (const story of [...project.before, ...project.after]) {
      expect(page).toContain(toHtml(story.heading));
      for (const text of [story.pick, ...story.body])
        if (text) expect(page).toContain(toHtml(text));
    }
    for (const feature of project.features) expect(page).toContain(feature.body);
    for (const image of project.gallery) expect(page).toContain(`alt="${image.alt}"`);
  });

  it("leads to the next one", async () => {
    const page = await html(`/projects/${project.slug}`);
    expect(page).toContain(`href="/projects/${nextProject(project).slug}"`);
  });

  it("only uses images that exist, and says how big each one is", async () => {
    const images = (await html(`/projects/${project.slug}`)).match(/<img[^>]*>/g) ?? [];
    expect(images.length).toBeGreaterThan(1);
    for (const image of images) {
      expect(image).toMatch(/ width="\d+" height="\d+"/);
      expect((await get(image.match(/src="([^"]+)"/)?.[1] ?? "")).status).toBe(200);
    }
  });
});

it("answers an unknown project with a 404", async () => {
  expect((await get("/projects/nope")).status).toBe(404);
});

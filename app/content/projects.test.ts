import { describe, expect, it } from "bun:test";
import { REDIRECTS } from "../../server/redirects";
import { filterProjects, nextProject, projects } from "./projects";

describe("projects", () => {
  it("run newest first", () => {
    const years = projects.map((project) => project.year);
    expect(years).toEqual([...years].sort((a, b) => b - a));
  });

  it("lead from one to the next, through all of them, and back to the start", () => {
    const seen: string[] = [];
    let project = projects[0];
    while (project && !seen.includes(project.slug)) {
      seen.push(project.slug);
      project = nextProject(project);
    }
    expect(seen).toHaveLength(projects.length);
    expect(project).toBe(projects[0]);
  });

  it("each have their own address and transition name", () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    expect(new Set(projects.map((project) => project.coverClass)).size).toBe(projects.length);
  });

  it("exist wherever an old address points to one", () => {
    for (const target of Object.values(REDIRECTS)) {
      if (!target.startsWith("/projects/")) continue;
      expect(projects.map((project) => `/projects/${project.slug}`)).toContain(target);
    }
  });
});

describe("filterProjects", () => {
  it.each([
    [null, "All", 4],
    ["apps", "Apps", 2],
    ["websites", "Websites", 1],
    ["campaigns", "Campaigns", 1],
    ["nonsense", "All", 4],
  ])("%s shows %s", (param, label, count) => {
    const { filter, shown } = filterProjects(param);
    expect(filter.label).toBe(label as typeof filter.label);
    expect(shown).toHaveLength(count);
  });
});

import { describe, expect, it } from "bun:test";
import { findRedirect, REDIRECTS } from "./redirects";

describe("findRedirect", () => {
  it.each([
    ["/sales", "/"],
    ["/blog", "/"],
    ["/blog/modern-css-techniques-2024", "/"],
    ["/tools", "/about"],
    ["/tools/", "/about"],
    ["/tools/svelte", "/about"],
    ["/projects/admiral-ai", "/projects/admiral"],
    ["/projects/cer-website/", "/projects/contest-every-race"],
  ])("sends %s to %s", (from, to) => {
    expect(findRedirect(from)).toBe(to);
  });

  it.each(["/", "/projects", "/projects/swiftflow", "/toolshed", "/constructor", "//example.com"])(
    "leaves %s alone",
    (path) => {
      expect(findRedirect(path)).toBeUndefined();
    },
  );

  it("never sends a visitor to another redirect", () => {
    for (const target of Object.values(REDIRECTS)) expect(findRedirect(target)).toBeUndefined();
  });
});

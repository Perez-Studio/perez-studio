import { describe, expect, it } from "bun:test";
import { get, html } from "../../test/site";
import { modeCookie, readMode } from "./mode";

describe("readMode", () => {
  it.each([
    ["mode=dark", "dark"],
    ["a=1; mode=light; b=2", "light"],
    ["mode=auto", "auto"],
    ["mode=purple", "auto"],
    ["mode=", "auto"],
    ["darkmode=dark", "auto"],
    [null, "auto"],
  ] as const)("reads %s as %s", (header, mode) => {
    expect(readMode(header)).toBe(mode);
  });
});

describe("modeCookie", () => {
  it("keeps a choice for a year, and removes it for auto", () => {
    expect(modeCookie("dark", true)).toBe(
      "mode=dark; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure",
    );
    expect(modeCookie("auto", false)).toBe("mode=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax");
  });
});

describe("the page the server sends", () => {
  const withCookie = (cookie: string) => html("/", { headers: { Cookie: cookie } });
  const checked = (page: string) =>
    page.match(/<input[^>]*name="mode"[^>]*>/g)?.filter((tag) => tag.includes("checked"));

  it("follows the device by default", async () => {
    const page = await html("/");
    expect(page).not.toContain("data-mode");
    expect(page.match(/name="theme-color"/g)).toHaveLength(2);
    expect(checked(page)).toEqual([expect.stringContaining('value="auto"')]);
  });

  it.each([
    ["light", "#ffffff"],
    ["dark", "#0c0c0d"],
  ])("starts in %s when that was chosen", async (mode, color) => {
    const page = await withCookie(`mode=${mode}`);
    expect(page).toContain(`<html lang="en" data-mode="${mode}">`);
    expect(page).toContain(`<meta name="theme-color" content="${color}"/>`);
    expect(checked(page)).toEqual([expect.stringContaining(`value="${mode}"`)]);
  });

  it("ignores any other cookie value", async () => {
    expect(await withCookie('mode="><script>')).not.toContain("data-mode");
  });

  it("keeps the choice on the error page", async () => {
    const page = await html("/nope", { headers: { Cookie: "mode=dark" } });
    expect(page).toContain('data-mode="dark"');
  });
});

describe("POST /mode", () => {
  const choose = (mode: string, headers: Record<string, string> = {}) =>
    get("/mode", { method: "POST", body: new URLSearchParams({ mode }), headers });

  it("saves the choice", async () => {
    expect((await choose("dark")).headers.get("Set-Cookie")).toStartWith("mode=dark;");
  });

  it.each(["auto", "purple", "dark; Domain=evil.test"])("stores nothing for %s", async (mode) => {
    expect((await choose(mode)).headers.get("Set-Cookie")).toStartWith("mode=; Path=/; Max-Age=0");
  });

  it("isn't a page to visit", async () => {
    expect((await get("/mode")).status).toBe(404);
  });
});

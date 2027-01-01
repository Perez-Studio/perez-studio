import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createFetchHandler } from "./server";
import { get } from "./test/site";

describe("the built site", () => {
  it("renders the home page on the server", async () => {
    const response = await get("/");
    expect(response.status).toBe(200);
    expect(await response.text()).toContain("I design and build software.</h1>");
  });

  it("answers unknown addresses with a real 404 page", async () => {
    const response = await get("/nope");
    expect(response.status).toBe(404);
    expect(await response.text()).toContain("This page isn’t here.");
  });

  it("answers health checks", async () => {
    const response = await get("/healthz");
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("ok");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("redirects old addresses for good, keeping the query", async () => {
    const response = await get("/projects/admiral-ai?ref=x");
    expect(response.status).toBe(301);
    expect(response.headers.get("Location")).toBe("/projects/admiral?ref=x");
  });

  it("puts one fresh nonce on the policy and every inline script", async () => {
    const nonces: string[] = [];
    for (let i = 0; i < 2; i++) {
      const response = await get("/");
      const policy = response.headers.get("Content-Security-Policy") ?? "";
      const nonce = policy.match(/'nonce-([^']+)'/)?.[1] ?? "";
      const inline = (await response.text()).match(/<script(?![^>]*\ssrc=)[^>]*>/g) ?? [];
      expect(inline.length).toBeGreaterThan(0);
      for (const tag of inline) expect(tag).toContain(`nonce="${nonce}"`);
      expect(policy).not.toContain("unsafe");
      nonces.push(nonce);
    }
    expect(nonces[0]).not.toBe(nonces[1]);
  });

  it("sends security headers everywhere and keeps pages out of shared caches", async () => {
    for (const path of ["/", "/healthz", "/sales", "/nope"]) {
      const { headers } = await get(path);
      expect(headers.get("X-Content-Type-Options")).toBe("nosniff");
      expect(headers.get("Strict-Transport-Security")).toMatch(/^max-age=\d+/);
    }
    expect((await get("/")).headers.get("Cache-Control")).toBe("private, no-cache");
  });
});

describe("static files", () => {
  let base: string;
  let fetch: ReturnType<typeof createFetchHandler>;
  const request = (path: string, init?: RequestInit) =>
    fetch(new Request(`http://site.test${path}`, init));

  beforeAll(() => {
    base = mkdtempSync(join(tmpdir(), "perez-studio-"));
    const clientDir = join(base, "client");
    mkdirSync(join(clientDir, "assets"), { recursive: true });
    writeFileSync(join(clientDir, "assets", "app-abc123.js"), "app");
    writeFileSync(join(clientDir, "mark.svg"), "<svg></svg>");
    writeFileSync(join(base, "outside.txt"), "outside");
    fetch = createFetchHandler({
      siteUrl: "https://site.test",
      handleDocument: async () => new Response("from the router"),
      clientDir,
      production: false,
    });
  });
  afterAll(() => rmSync(base, { recursive: true, force: true }));

  it("caches hashed files forever and other files briefly", async () => {
    const hashed = await request("/assets/app-abc123.js");
    expect(await hashed.text()).toBe("app");
    expect(hashed.headers.get("Cache-Control")).toContain("immutable");
    expect((await request("/mark.svg")).headers.get("Cache-Control")).toBe("public, max-age=3600");
  });

  it.each([
    "/missing.txt",
    "/../outside.txt",
    "/%2e%2e/outside.txt",
    "/assets/..%2f..%2foutside.txt",
    "/%00mark.svg",
    "/%E0%A4%A",
  ])("hands %s to the router", async (path) => {
    expect(await (await request(path)).text()).toBe("from the router");
  });

  it("serves files for reads only", async () => {
    expect(await (await request("/mark.svg", { method: "POST" })).text()).toBe("from the router");
  });
});

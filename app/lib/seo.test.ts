import { describe, expect, it } from "bun:test";
import { get, html, SITE } from "../../test/site";
import { PAGES } from "./seo";

const read = (page: string, pattern: RegExp) => page.match(pattern)?.[1];

describe.each(PAGES)("%s", (path) => {
  it("names its own address, title and share image", async () => {
    const page = await html(path);
    expect(read(page, /<link rel="canonical" href="([^"]+)"/)).toBe(SITE + path);
    expect(read(page, /property="og:url" content="([^"]+)"/)).toBe(SITE + path);
    expect(read(page, /name="description" content="([^"]+)"/)?.length).toBeGreaterThan(40);

    const image = read(page, /property="og:image" content="([^"]+)"/) ?? "";
    expect(image).toStartWith(`${SITE}/share/`);
    const response = await get(image.replace(SITE, ""));
    expect(response.headers.get("Content-Type")).toBe("image/jpeg");
    const size = await new Bun.Image(await response.arrayBuffer()).metadata();
    expect([size.width, size.height]).toEqual([1200, 630]);
  });
});

it("gives every page a different title and description", async () => {
  const pages = await Promise.all(PAGES.map((path) => html(path)));
  const titles = pages.map((page) => read(page, /<title>([^<]+)</));
  const descriptions = pages.map((page) => read(page, /name="description" content="([^"]+)"/));
  expect(new Set(titles).size).toBe(PAGES.length);
  expect(new Set(descriptions).size).toBe(PAGES.length);
});

it("treats a filtered list as the same page", async () => {
  expect(await html("/projects?kind=apps")).toContain(`rel="canonical" href="${SITE}/projects"`);
});

it("lists every page in the sitemap, and the sitemap in robots.txt", async () => {
  const sitemap = await get("/sitemap.xml");
  expect(sitemap.headers.get("Content-Type")).toContain("application/xml");
  const addresses = [...(await sitemap.text()).matchAll(/<loc>([^<]+)</g)].map(([, url]) => url);
  expect(addresses).toEqual(PAGES.map((path) => SITE + path));
  expect(await html("/robots.txt")).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

it("has the icons browsers and phones ask for", async () => {
  for (const icon of ["/favicon.svg", "/favicon.ico", "/apple-touch-icon.png"]) {
    expect((await get(icon)).status).toBe(200);
  }
});

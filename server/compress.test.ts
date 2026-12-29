import { describe, expect, it } from "bun:test";
import { get } from "../test/site";
import { compress } from "./compress";

const ask = (encoding?: string, method = "GET") =>
  new Request("https://site.test/", {
    method,
    headers: encoding ? { "Accept-Encoding": encoding } : {},
  });
const text = () => new Response("a".repeat(5000), { headers: { "Content-Type": "text/css" } });

describe("compress", () => {
  it("shrinks text, and it unpacks to the same thing", async () => {
    const response = compress(ask("br, gzip"), text());
    expect(response.headers.get("Content-Encoding")).toBe("gzip");
    expect(response.headers.get("Vary")).toContain("Accept-Encoding");
    const packed = await response.bytes();
    expect(packed.length).toBeLessThan(200);
    expect(new TextDecoder().decode(Bun.gunzipSync(packed))).toBe("a".repeat(5000));
  });

  it.each([undefined, "br", "gzip;q=0"])("leaves it alone for Accept-Encoding: %s", (encoding) => {
    expect(compress(ask(encoding), text()).headers.has("Content-Encoding")).toBe(false);
  });

  it("leaves pictures alone", () => {
    const picture = new Response("x", { headers: { "Content-Type": "image/webp" } });
    expect(compress(ask("gzip"), picture)).toBe(picture);
  });
});

it("compresses real pages, and keeps their security headers", async () => {
  const response = await get("/", { headers: { "Accept-Encoding": "gzip" } });
  expect(response.headers.get("Content-Encoding")).toBe("gzip");
  expect(response.headers.has("Content-Security-Policy")).toBe(true);
  const page = new TextDecoder().decode(Bun.gunzipSync(await response.bytes()));
  expect(page).toContain("I design and build software.");
});

import { describe, expect, it } from "bun:test";
import { parseEnv } from "./env";

const valid = { SITE_URL: "http://localhost:3000/" };

describe("parseEnv", () => {
  it("applies defaults and drops the trailing slash", () => {
    expect(parseEnv(valid)).toEqual({
      NODE_ENV: "development",
      PORT: 3000,
      SITE_URL: "http://localhost:3000",
    });
  });

  it.each([
    ["SITE_URL", {}],
    ["SITE_URL", { SITE_URL: "not a url" }],
    ["SITE_URL", { SITE_URL: "ftp://example.com" }],
    ["SITE_URL", { SITE_URL: "http://example.com", NODE_ENV: "production" }],
    ["PORT", { ...valid, PORT: "70000" }],
    ["NODE_ENV", { ...valid, NODE_ENV: "staging" }],
  ])("rejects a bad %s: %o", (key, source) => {
    expect(() => parseEnv(source)).toThrow(key);
  });

  it("never puts values in the error message", () => {
    expect(() => parseEnv({ SITE_URL: "secret-value" })).toThrow(/^(?![\s\S]*secret-value)/);
  });
});

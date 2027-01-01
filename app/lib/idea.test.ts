import { describe, expect, it } from "bun:test";
import { cleanIdea, IDEA_LIMIT, mailLink } from "./idea";

describe("cleanIdea", () => {
  it.each([
    ["  a Mac   app. ", "a Mac app"],
    ["a\r\nb", "a b"],
    ["...", ""],
    [null, ""],
    [undefined, ""],
  ])("turns %j into %j", (value, expected) => {
    expect(cleanIdea(value)).toBe(expected);
  });

  it("keeps it short", () => {
    expect(cleanIdea("a".repeat(500))).toHaveLength(IDEA_LIMIT);
  });
});

describe("mailLink", () => {
  it("is only the address without an idea", () => {
    expect(mailLink("")).toBe("mailto:hello@kevinperezut.me");
  });

  it("starts the email, and keeps the idea out of the other mail fields", () => {
    const link = mailLink("a site & more?cc=x@example.com");
    expect(link.split("?")).toHaveLength(2);
    expect(link).not.toContain("&");
    expect(decodeURIComponent(link.split("?body=")[1] ?? "")).toBe(
      "Hi Kevin, I’m building a site & more?cc=x@example.com. ",
    );
  });
});

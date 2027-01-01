import { describe, expect, it } from "bun:test";
import { join } from "node:path";
import { toolkit } from "../content/tools";
import { columnsFor, emptySpots, toolkitCss } from "./toolkit-grid";

const widths = Array.from({ length: 921 }, (_, i) => 240 + i);

describe("columnsFor", () => {
  it.each(Array.from({ length: 23 }, (_, i) => i + 1))(
    "leaves the fewest empty spots for %d tools",
    (tools) => {
      for (const width of widths) {
        const columns = columnsFor(tools, width);
        const most = Math.max(1, Math.floor((width + 4) / 92));
        const least = Math.min(most, Math.max(3, Math.ceil(width / 230)));
        expect(columns).toBeGreaterThanOrEqual(least);
        expect(columns).toBeLessThanOrEqual(most);
        for (let other = least; other <= most; other++) {
          expect(emptySpots(tools, columns)).toBeLessThanOrEqual(emptySpots(tools, other));
        }
      }
    },
  );

  it("gives 13 tools rows of 7 and 6 on a wide page", () => {
    expect(columnsFor(13, 1120)).toBe(7);
  });
});

it("matches the committed CSS (if not, run `bun run toolkit:css`)", async () => {
  const css = await Bun.file(join(import.meta.dir, "../styles/toolkit.css")).text();
  const squash = (text: string) => text.replace(/\s+/g, "");
  expect(squash(css)).toBe(squash(toolkitCss(toolkit.length)));
});

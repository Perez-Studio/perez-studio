// Picks how many columns the Toolkit gets at each width, so that the last row
// has as few empty spots as possible (13 tools: 7 columns, then 7 + 6).
const GAP = 4;
const NARROWEST = 88; // fits the longest name
const WIDEST = 230;
const TIGHT = 108; // narrower columns need smaller text
const FROM = 240;
const TO = 1160; // the page column never gets wider

export function emptySpots(tools: number, columns: number): number {
  return (columns - (tools % columns)) % columns;
}

export function columnsFor(tools: number, width: number): number {
  const most = Math.max(1, Math.floor((width + GAP) / (NARROWEST + GAP)));
  const least = Math.min(most, Math.max(3, Math.ceil(width / WIDEST)));
  let best = most;
  for (let columns = most; columns >= least; columns--) {
    if (emptySpots(tools, columns) < emptySpots(tools, best)) best = columns;
  }
  return best;
}

// The same choice for every width, as CSS container queries.
export function toolkitCss(tools: number): string {
  const rules: string[] = [];
  let last = "";
  for (let width = FROM; width <= TO; width++) {
    const columns = columnsFor(tools, width);
    const column = (width - GAP * (columns - 1)) / columns;
    const size = column < TIGHT ? "0.8125rem" : "0.9375rem";
    const body = `    grid-template-columns: repeat(${columns}, minmax(0, 1fr));\n    font-size: ${size};`;
    if (body === last) continue;
    last = body;
    const rule = `  .toolkit {\n${body}\n  }`;
    rules.push(`@container toolkit (min-width: ${width}px) {\n${rule}\n}`);
  }
  return `/* Written by \`bun run toolkit:css\`. Run it again after changing the tools. */\n${rules.join("\n")}\n`;
}

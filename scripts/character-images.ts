// Draws the still pictures of the character with the same code that animates
// him, using Chrome. Run `bun run images:character` after changing him or a
// pose. Add names, like character-call, to redraw only those. Set CHROME if
// Chrome isn't found.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { PEEK } from "../app/character/frame";
import { findChrome } from "./chrome";

const root = join(import.meta.dir, "..");
const chrome = findChrome();
const temporary = mkdtempSync(join(tmpdir(), "character-"));

// Drawn at twice the size, then halved, for smooth edges.
const only = process.argv.slice(2);
const pictures = [
  { file: "character-wave", pose: "waving", width: 990, height: Math.round(990 / PEEK) },
  { file: "character-hello", pose: "hello", width: 800, height: 800 },
  { file: "character-call", pose: "callMe", width: 860, height: 860 },
  { file: "character-laptop", pose: "behindLaptop", width: 860, height: 860 },
].filter(({ file }) => only.length === 0 || only.includes(file));

try {
  const bundle = await Bun.build({ entrypoints: [join(import.meta.dir, "character-still.ts")] });
  const script = await bundle.outputs[0]?.text();
  const page = join(temporary, "page.html");
  await Bun.write(join(temporary, "still.js"), script ?? "");
  await Bun.write(
    page,
    `<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}canvas{display:block}</style><body><script type="module" src="still.js"></script>`,
  );
  await Promise.all(
    pictures.map(async ({ file, pose, width, height }) => {
      const picture = join(temporary, `${file}.png`);
      await Bun.$`${chrome} --headless --no-sandbox --hide-scrollbars --allow-file-access-from-files --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist --default-background-color=00000000 --user-data-dir=${join(temporary, `profile-${file}`)} --window-size=${width * 2},${height * 2} --virtual-time-budget=2000 --screenshot=${picture} ${`${pathToFileURL(page).href}#${pose},${width * 2},${height * 2}`}`.quiet();
      const image = new Bun.Image(await Bun.file(picture).arrayBuffer());
      await Bun.write(
        join(root, `images/${file}.webp`),
        await image.resize(width).webp({ quality: 92 }).bytes(),
      );
    }),
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}

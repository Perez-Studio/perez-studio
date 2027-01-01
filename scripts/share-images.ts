// Draws the pictures that show when someone shares a link, plus the app icons,
// by taking screenshots with Chrome. Run `bun run images:share` after changing
// a project's name, line or cover. Set CHROME if Chrome isn't found.
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { projects } from "../app/content/projects";
import { site } from "../app/content/site";

const root = join(import.meta.dir, "..");
const temporary = mkdtempSync(join(tmpdir(), "share-"));
const chrome = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("Chrome wasn't found. Set CHROME to its path and try again.");

const file = (path: string) => pathToFileURL(join(root, path)).href;
const inter = file("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");
const mark = (size: number) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path opacity=".45" d="M24 15V85"/><path d="M76 17L46 50L76 83"/></svg>`;

const css = `
@font-face { font-family: Inter; src: url("${inter}"); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 100vw; height: 100vh; overflow: hidden; font-family: Inter; color: #161618; background: #f6f6f7; letter-spacing: -0.03em; }
.site { height: 100%; display: grid; place-content: center; justify-items: center; gap: 44px; }
h1 { font-size: 76px; font-weight: 600; letter-spacing: -0.04em; line-height: 1.05; }
.site p { font-size: 32px; color: #68686e; letter-spacing: -0.02em; }
.project { padding: 46px 64px 0; }
.project h1 { font-size: 64px; }
.project p { margin-top: 14px; font-size: 30px; color: #68686e; letter-spacing: -0.02em; }
.project svg { position: absolute; top: 48px; right: 60px; }
.project img { display: block; width: 1072px; margin-top: 34px; border-radius: 28px; }
.icon { height: 100%; display: grid; place-items: center; background: #fff; }
`;

async function draw(name: string, body: string, width: number, height: number) {
  const page = join(temporary, `${name}.html`);
  const picture = join(temporary, `${name}.png`);
  await Bun.write(page, `<!doctype html><meta charset="utf-8"><style>${css}</style>${body}`);
  await Bun.$`${chrome} --headless --no-sandbox --hide-scrollbars --allow-file-access-from-files --user-data-dir=${join(temporary, `profile-${name}`)} --window-size=${width},${height} --virtual-time-budget=2000 --screenshot=${picture} ${pathToFileURL(page).href}`.quiet();
  return new Bun.Image(await Bun.file(picture).arrayBuffer());
}

async function share(name: string, body: string) {
  const picture = await draw(name, body, 1200, 630);
  await Bun.write(
    join(root, `public/share/${name}.jpg`),
    await picture.jpeg({ quality: 86 }).bytes(),
  );
}

try {
  await share(
    "site",
    `<div class="site">${mark(150)}<h1>${site.tagline}</h1><p>${site.name}</p></div>`,
  );
  for (const project of projects) {
    // Under Bun, an imported image is its path on disk.
    const cover = pathToFileURL(project.cover.src).href;
    await share(
      project.slug,
      `<div class="project">${mark(60)}<h1>${project.name}</h1><p>${project.line}</p><img src="${cover}"></div>`,
    );
  }

  const icon = async (size: number) =>
    (await draw("icon", `<div class="icon">${mark(320)}</div>`, 512, 512))
      .resize(size)
      .png()
      .bytes();
  await Bun.write(join(root, "public/apple-touch-icon.png"), await icon(180));

  // An .ico file is a short header in front of a PNG.
  const png = await icon(32);
  const header = new DataView(new ArrayBuffer(22));
  header.setUint16(2, 1, true);
  header.setUint16(4, 1, true);
  header.setUint8(6, 32);
  header.setUint8(7, 32);
  header.setUint16(10, 1, true);
  header.setUint16(12, 32, true);
  header.setUint32(14, png.length, true);
  header.setUint32(18, 22, true);
  await Bun.write(
    join(root, "public/favicon.ico"),
    Buffer.concat([new Uint8Array(header.buffer), png]),
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}

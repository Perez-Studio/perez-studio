// Writes every picture the site uses, in the sizes it needs, from the masters
// in images/. To change a picture, replace its master and run `bun run images`.
import { readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const masters = join(root, "images");
const out = join(root, "app/images");
const QUALITY = 80;

// Widths in pixels: about 1x and 2x of how large each kind appears.
const covers = [640, 1080, 1440, 2240];
const widths: Record<string, number[]> = {
  admiral: covers,
  cer: covers,
  swiftflow: covers,
  hhm: covers,
  milwaukee: [400, 800, 1200],
  provo: [400, 800, 1200],
  "san-diego": [400, 800, 1200],
  "character-wave": [330, 660, 990],
  "character-hello": [300, 600, 800],
  "character-call": [430, 860],
  "character-laptop": [430, 860],
};
const otherWidths = [360, 720, 1100];

const read = async (path: string) => new Bun.Image(await Bun.file(path).arrayBuffer());
const camel = (name: string) => name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
const webp = (folder: string) =>
  readdirSync(folder)
    .filter((file) => file.endsWith(".webp"))
    .sort();

for (const file of webp(out)) rmSync(join(out, file));

const imports: string[] = [];
const entries: string[] = [];

for (const file of webp(masters)) {
  const name = file.replace(".webp", "");
  const master = await (await read(join(masters, file))).metadata();
  const wanted = widths[name] ?? otherWidths;
  // Never larger than the master.
  const sizes = [...new Set(wanted.map((width) => Math.min(width, master.width)))];
  const set: string[] = [];
  for (const width of sizes) {
    const image = await read(join(masters, file));
    await Bun.write(
      join(out, `${name}-${width}.webp`),
      await image.resize(width).webp({ quality: QUALITY }).bytes(),
    );
    imports.push(`import ${camel(name)}${width} from "~/images/${name}-${width}.webp";`);
    set.push(`\${${camel(name)}${width}} ${width}w`);
  }
  const largest = sizes.at(-1) ?? master.width;
  const height = Math.round((largest * master.height) / master.width);
  entries.push(
    `  ${camel(name)}: { src: ${camel(name)}${largest}, srcSet: \`${set.join(", ")}\`, width: ${largest}, height: ${height} },`,
  );
}

for (const file of webp(join(out, "icons"))) {
  const name = camel(file.replace(".webp", ""));
  const { width, height } = await (await read(join(out, "icons", file))).metadata();
  imports.push(`import ${name} from "~/images/icons/${file}";`);
  entries.push(`  ${name}: { src: ${name}, width: ${width}, height: ${height} },`);
}

await Bun.write(
  join(root, "app/content/images.ts"),
  `// Written by \`bun run images\`. Every image the pages use, with its real size
// so nothing shifts as it loads.
${imports.join("\n")}

export type SiteImage = { src: string; srcSet?: string; width: number; height: number };

export const images = {
${entries.join("\n")}
} satisfies Record<string, SiteImage>;
`,
);

import { toolkit } from "../app/content/tools";
import { toolkitCss } from "../app/lib/toolkit-grid";

await Bun.write(`${import.meta.dir}/../app/styles/toolkit.css`, toolkitCss(toolkit.length));

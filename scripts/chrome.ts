import { existsSync } from "node:fs";

// Finds Chrome for the scripts that draw pictures with it.
export function findChrome(): string {
  const path = [
    process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].find((candidate) => candidate && existsSync(candidate));
  if (!path) throw new Error("Chrome wasn't found. Set CHROME to its path and try again.");
  return path;
}

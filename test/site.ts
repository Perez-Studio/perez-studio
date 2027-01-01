import { loadSite } from "../server";

// Requests go through the real server.ts handler and the production build, so
// `bun run test` builds first. Bun's test runner resolves modules differently
// from Vite, and rendering routes from source could hide a broken build.
export const SITE = "https://site.test";
const site = await loadSite({ production: true, siteUrl: SITE });

export function get(path: string, init?: RequestInit): Promise<Response> {
  return site(new Request(SITE + path, init));
}

export async function html(path: string, init?: RequestInit): Promise<string> {
  return (await get(path, init)).text();
}

// The same request as it looks when a proxy has already handled HTTPS.
export function http(path: string, init?: RequestInit): Promise<Response> {
  return site(new Request(SITE.replace("https:", "http:") + path, init));
}

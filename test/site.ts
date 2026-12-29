import { loadSite } from "../server";

// Requests go through the real server.ts handler and the production build, so
// `bun run test` builds first. Bun's test runner resolves modules differently
// from Vite, and rendering routes from source could hide a broken build.
const site = await loadSite(true);

export function get(path: string, init?: RequestInit): Promise<Response> {
  return site(new Request(`https://site.test${path}`, init));
}

export async function html(path: string, init?: RequestInit): Promise<string> {
  return (await get(path, init)).text();
}

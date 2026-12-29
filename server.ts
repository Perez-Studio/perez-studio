import { resolve, sep } from "node:path";
import { createRequestHandler, RouterContextProvider, type ServerBuild } from "react-router";
import { nonceContext } from "./app/lib/request-context";
import { compress } from "./server/compress";
import { getEnv } from "./server/env";
import { findRedirect } from "./server/redirects";
import { applySecurityHeaders, createNonce } from "./server/security/headers";

type HandleDocument = (request: Request, context: RouterContextProvider) => Promise<Response>;

export type FetchHandlerOptions = {
  handleDocument: HandleDocument;
  clientDir: string;
  production: boolean;
  siteUrl: string;
};

const HASHED_ASSET_CACHE = "public, max-age=31536000, immutable";
const DEFAULT_ASSET_CACHE = "public, max-age=3600";
// Pages can depend on a cookie, so no shared cache may keep them.
const PAGE_CACHE = "private, no-cache";

// Serves a file from the client build, or returns undefined so the request
// falls through to React Router. Never serves anything outside clientDir.
async function serveStatic(pathname: string, clientDir: string): Promise<Response | undefined> {
  if (pathname.endsWith("/")) return undefined;

  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return undefined;
  }
  if (decoded.includes("\0")) return undefined;

  const root = resolve(clientDir);
  const filePath = resolve(root, `.${decoded}`);
  if (!filePath.startsWith(root + sep)) return undefined;

  const file = Bun.file(filePath);
  if (!(await file.exists())) return undefined;

  const cacheControl = decoded.startsWith("/assets/") ? HASHED_ASSET_CACHE : DEFAULT_ASSET_CACHE;
  return new Response(file, { headers: { "Cache-Control": cacheControl } });
}

export function createFetchHandler({
  handleDocument,
  clientDir,
  production,
  siteUrl,
}: FetchHandlerOptions) {
  const { origin } = new URL(siteUrl);
  return async function fetch(request: Request): Promise<Response> {
    const nonce = createNonce();
    const url = new URL(request.url);

    let response: Response | undefined;
    if (request.method === "GET" || request.method === "HEAD") {
      const target = findRedirect(url.pathname);
      response = target
        ? new Response(null, { status: 301, headers: { Location: target + url.search } })
        : await serveStatic(url.pathname, clientDir);
    }

    if (!response) {
      const context = new RouterContextProvider();
      context.set(nonceContext, nonce);
      // The proxy in front handles HTTPS, so requests arrive as http://. React
      // Router compares a form's origin with this address and refuses a mismatch.
      const publicRequest = new Request(origin + url.pathname + url.search, request);
      response = await handleDocument(publicRequest, context);
    }

    // Responses from React Router can have immutable headers, so copy them
    // before adding ours.
    const headers = new Headers(response.headers);
    if (headers.get("Content-Type")?.startsWith("text/html") && !headers.has("Cache-Control")) {
      headers.set("Cache-Control", PAGE_CACHE);
    }
    applySecurityHeaders(headers, { nonce, production });
    return compress(
      request,
      new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      }),
    );
  };
}

// The production build in build/, as one request handler. Tests use it too.
export async function loadSite({ production, siteUrl }: { production: boolean; siteUrl: string }) {
  const build = (await import(resolve(import.meta.dir, "build/server/index.js"))) as ServerBuild;
  return createFetchHandler({
    handleDocument: createRequestHandler(build, production ? "production" : "test"),
    clientDir: resolve(import.meta.dir, "build/client"),
    production,
    siteUrl,
  });
}

if (import.meta.main) {
  const env = getEnv();
  const server = Bun.serve({
    port: env.PORT,
    fetch: await loadSite({
      production: env.NODE_ENV === "production",
      siteUrl: env.SITE_URL,
    }),
  });
  console.log(`Listening on ${server.url}`);

  const shutdown = async () => {
    await server.stop();
    process.exit(0);
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

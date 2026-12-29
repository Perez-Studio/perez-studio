const COMPRESSIBLE = /^(?:text\/|application\/(?:javascript|json|xml|manifest\+json)|image\/svg)/;

function acceptsGzip(request: Request): boolean {
  return (request.headers.get("Accept-Encoding") ?? "")
    .split(",")
    .map((item) => item.replace(/\s/g, "").toLowerCase())
    .some((item) => item.startsWith("gzip") && !/;q=0(?:\.0*)?$/.test(item));
}

// Shrinks text on its way out. Pictures and fonts are already compressed.
export function compress(request: Request, response: Response): Response {
  const headers = new Headers(response.headers);
  if (!response.body || !COMPRESSIBLE.test(headers.get("Content-Type") ?? "")) return response;
  // Caches must keep the compressed and plain versions apart.
  headers.append("Vary", "Accept-Encoding");
  const init = { status: response.status, statusText: response.statusText, headers };
  if (request.method === "HEAD" || headers.has("Content-Encoding") || !acceptsGzip(request)) {
    return new Response(response.body, init);
  }
  headers.set("Content-Encoding", "gzip");
  headers.delete("Content-Length");
  return new Response(response.body.pipeThrough(new CompressionStream("gzip")), init);
}

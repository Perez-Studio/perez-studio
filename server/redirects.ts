// Addresses from the old site, and where each one lives now. A key ending in
// "/*" also covers everything below it.
export const REDIRECTS: Record<string, string> = {
  "/sales": "/",
  "/blog/*": "/",
  "/tools/*": "/about",
  "/projects/admiral-ai": "/projects/admiral",
  "/projects/cer-website": "/projects/contest-every-race",
};

export function findRedirect(pathname: string): string | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (Object.hasOwn(REDIRECTS, path)) return REDIRECTS[path];
  const section = `/${path.split("/")[1]}/*`;
  return Object.hasOwn(REDIRECTS, section) ? REDIRECTS[section] : undefined;
}

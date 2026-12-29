import inter from "@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2?url";
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from "react-router";
import { Band } from "./components/Band";
import { SiteShell } from "./components/SiteShell";
import { site } from "./content/site";
import { readMode, THEME_COLOR } from "./lib/mode";
import { buttonPrimary, lead } from "./styles/classes";
import "./styles/app.css";
import type { Route } from "./+types/root";

export const links: Route.LinksFunction = () => [
  // Fetched early, so text never changes shape as the page appears.
  { rel: "preload", href: inter, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

export function loader({ request }: Route.LoaderArgs) {
  return {
    mode: readMode(request.headers.get("Cookie")),
    // server.ts sets this to SITE_URL's address.
    siteUrl: new URL(request.url).origin,
  };
}

export function Layout({ children }: { children: ReactNode }) {
  const mode = useRouteLoaderData<typeof loader>("root")?.mode ?? "auto";
  return (
    <html lang="en" data-mode={mode === "auto" ? undefined : mode}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {mode === "auto" ? (
          <>
            <meta
              name="theme-color"
              media="(prefers-color-scheme: light)"
              content={THEME_COLOR.light}
            />
            <meta
              name="theme-color"
              media="(prefers-color-scheme: dark)"
              content={THEME_COLOR.dark}
            />
          </>
        ) : (
          <meta name="theme-color" content={THEME_COLOR[mode]} />
        )}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const title = notFound ? site.errors.notFoundTitle : site.errors.genericTitle;
  return (
    <SiteShell>
      <title>{`${title} ${site.name}`}</title>
      <Band labelledBy="error-title">
        <h1 id="error-title">{title}</h1>
        <p className={`mt-4 mb-8 ${lead}`}>
          {notFound ? site.errors.notFoundBody : site.errors.genericBody}
        </p>
        <Link to="/" className={buttonPrimary}>
          {site.errors.home}
        </Link>
      </Band>
    </SiteShell>
  );
}

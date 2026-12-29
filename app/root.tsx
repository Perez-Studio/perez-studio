import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { site } from "./content/site";
import "./styles/app.css";
import type { Route } from "./+types/root";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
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
    <main>
      <title>{`${title} ${site.name}`}</title>
      <h1>{title}</h1>
      <p>{notFound ? site.errors.notFoundBody : site.errors.genericBody}</p>
      <Link to="/">{site.errors.home}</Link>
    </main>
  );
}

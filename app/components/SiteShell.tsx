import type { ReactNode } from "react";
import { useRouteLoaderData } from "react-router";
import { site } from "~/content/site";
import type { loader } from "~/root";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

// Header, main and footer, for every page including the error page.
export function SiteShell({ children }: { children: ReactNode }) {
  const mode = useRouteLoaderData<typeof loader>("root")?.mode ?? "auto";
  return (
    <>
      <a
        href="#main"
        className="bg-text text-page fixed top-3 left-4 z-20 -translate-y-20 rounded-[10px] px-4.5 py-3 focus-visible:translate-y-0"
      >
        {site.skipLink}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter mode={mode} />
    </>
  );
}

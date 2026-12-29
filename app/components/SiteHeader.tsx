import { NavLink } from "react-router";
import { site } from "~/content/site";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="border-line bg-page/78 sticky top-0 z-10 border-b backdrop-blur-[18px] backdrop-saturate-160 [view-transition-name:site-header]">
      <nav aria-label={site.nav.label} className="wrap flex h-15 items-center gap-1">
        <Logo place="header" />
        {site.nav.links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            viewTransition
            className="text-quiet hover:text-text aria-[current=page]:text-text tablet:px-3 tablet:last:-mr-3 flex min-h-11 items-center px-2.5 text-[0.9375rem] no-underline transition-colors duration-200 last:-mr-2.5 aria-[current=page]:font-medium"
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

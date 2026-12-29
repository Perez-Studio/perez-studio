import { Link } from "react-router";
import { site } from "~/content/site";
import type { Mode } from "~/lib/mode";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { ModeSwitch } from "./ModeSwitch";

// Group names show from tablet up. Phones keep them for screen readers only.
const heading =
  "sr-only tablet:not-sr-only tablet:mb-1.5 text-[0.9375rem] font-medium leading-6 tracking-normal text-quiet";
const link =
  "group inline-flex min-h-11 min-w-11 items-center justify-center gap-2.5 font-medium text-text no-underline tablet:justify-start";
const linkText =
  "underline-offset-5 decoration-[1.5px] group-hover:underline group-focus-visible:underline";

export function SiteFooter({ mode }: { mode: Mode }) {
  const { footer, nav } = site;
  return (
    <footer className="border-line bg-surface text-quiet border-t pt-[clamp(2.5rem,5vw,4rem)] pb-[max(1.75rem,env(safe-area-inset-bottom,0px))] text-base">
      <div className="wrap">
        <div className="tablet:grid-cols-[auto_auto_auto] tablet:justify-between tablet:justify-items-start tablet:gap-x-8 tablet:gap-y-10 tablet:text-left desktop:grid-cols-[minmax(0,1fr)_auto_auto_auto] desktop:gap-x-[clamp(2.5rem,6.5vw,5.5rem)] grid justify-items-center gap-6 text-center">
          <div className="tablet:col-span-full desktop:col-span-1">
            <Logo place="footer" />
            <p className="mt-1">{site.tagline}</p>
          </div>

          <nav aria-labelledby="footer-site">
            <h2 id="footer-site" className={heading}>
              {footer.siteHeading}
            </h2>
            <ul className="tablet:block flex gap-7">
              {nav.links.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={link}>
                    <span className={linkText}>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-profiles">
            <h2 id="footer-profiles" className={heading}>
              {footer.profilesHeading}
            </h2>
            <ul className="tablet:block flex gap-1">
              {footer.profiles.map((profile) => (
                <li key={profile.href}>
                  <a href={profile.href} className={link}>
                    <span className="text-quiet group-hover:text-text transition-colors duration-200">
                      <Icon name={profile.icon} />
                    </span>
                    <span className={`tablet:not-sr-only sr-only ${linkText}`}>{profile.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ModeSwitch mode={mode} headingClass={heading} />
        </div>

        <div className="border-line tablet:mt-[clamp(2.25rem,4.5vw,3.5rem)] tablet:flex-row tablet:flex-wrap tablet:justify-between tablet:text-left mt-7 flex flex-col items-center gap-x-8 gap-y-1.5 border-t pt-5.5 text-center text-[0.9375rem]">
          <p>{footer.copyright}</p>
          <p className="group">
            {footer.born}{" "}
            <span className="whitespace-nowrap">
              {footer.builtWith}{" "}
              <span className="text-heart group-hover:animate-beat inline-block align-[-0.2em]">
                <Icon name="favorite" size={18} />
                <span className="sr-only">{footer.love}</span>
              </span>{" "}
              {footer.builtIn}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

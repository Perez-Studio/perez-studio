import type { IconName } from "~/components/icon-shapes";

const profiles: { name: string; href: string; icon: IconName }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/kevinperezut/", icon: "logo-linkedin" },
  { name: "GitHub", href: "https://github.com/perezstudio", icon: "logo-github" },
  { name: "Dribbble", href: "https://dribbble.com/perezstudioio", icon: "logo-dribbble" },
  { name: "X", href: "https://x.com/perezstudioio", icon: "logo-x" },
];

// Copy shared by every page. "\u00a0" keeps a name on one line.
export const site = {
  name: "Kevin Perez",
  tagline: "I design and build software.",
  description:
    "Kevin Perez is a design engineer in Milwaukee who designs and builds Mac apps, websites and campaign tools.",
  skipLink: "Skip to content",
  nav: {
    label: "Main",
    links: [
      { label: "Projects", to: "/projects" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  footer: {
    siteHeading: "Site",
    profilesHeading: "Elsewhere",
    profiles,
    modeHeading: "Appearance",
    modes: { light: "Light", dark: "Dark", auto: "Auto" },
    copyright: "© 2026 Kevin\u00a0Perez",
    born: "Born in San\u00a0Diego.",
    builtWith: "Built with",
    love: "love",
    builtIn: "in Milwaukee.",
  },
  errors: {
    notFoundTitle: "This page isn’t here.",
    notFoundBody: "It may have moved, or the address may have a typo.",
    genericTitle: "Something went wrong.",
    genericBody: "Try again in a moment.",
    home: "Go to the Home Page",
  },
};

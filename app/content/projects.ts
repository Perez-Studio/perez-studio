import type { IconName } from "~/components/icon-shapes";
import { images, type SiteImage } from "./images";
import { type Tool, tools } from "./tools";

export type Kind = "Apps" | "Websites" | "Campaigns";

// A heading with paragraphs. "pick" is the decision itself, shown larger.
export type Story = { heading: string; pick?: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  year: number;
  kind: Kind;
  featured: boolean;
  line: string;
  tag: string;
  icon: SiteImage;
  cover: SiteImage & { alt: string };
  // Names the cover for page transitions. A complete class name, so Tailwind finds it.
  coverClass: string;
  facts: { icon: IconName; label: string; value: string }[];
  madeWith: Tool[];
  link?: { label: string; href: string };
  before: Story[];
  numbers: { icon: IconName; value: string; label: string }[];
  features: {
    icon: IconName;
    image: SiteImage & { alt: string };
    heading: string;
    body: string;
  }[];
  gallery: (SiteImage & { alt: string })[];
  after: Story[];
};

const role = (value: string) => ({ icon: "design", label: "Role", value }) as const;
const platform = (value: string) => ({ icon: "this-mac", label: "Platform", value }) as const;

// Newest first. "\u00a0" keeps a name or date on one line.
export const projects: Project[] = [
  {
    slug: "admiral",
    name: "Admiral",
    year: 2026,
    kind: "Apps",
    featured: true,
    line: "Run several Claude Code chats at once, in one Mac window.",
    tag: "A Mac app for Claude Code",
    icon: images.admiralIcon,
    cover: { ...images.admiral, alt: "Admiral icon beside its dark app window" },
    coverClass: "[view-transition-name:cover-admiral]",
    facts: [role("Design & engineering"), platform("macOS 15 and later")],
    madeWith: [{ ...tools.swift, name: "Swift, SwiftUI & AppKit" }],
    link: { label: "Visit admiralai.dev", href: "https://www.admiralai.dev" },
    before: [
      {
        heading: "Why I made it",
        body: [
          "Claude Code lives in the terminal, one conversation per window. Working on several things meant juggling tabs, checking back to see what had finished, and doing git somewhere else.",
          "I wanted a proper Mac workspace for it.",
        ],
      },
    ],
    numbers: [],
    features: [
      {
        icon: "conversations",
        image: { ...images.admiralChats, alt: "Admiral sidebar listing projects and chats" },
        heading: "Every chat in its place",
        body: "Chats sit under their projects. Each has its own process and history, so you can leave one working and move to another.",
      },
      {
        icon: "permission",
        image: {
          ...images.admiralComposer,
          alt: "Admiral message box with model and permission menus",
        },
        heading: "You stay in charge",
        body: "When Claude wants to run a tool, Admiral shows exactly what it’s asking for. Approve it once, or for the whole session.",
      },
    ],
    gallery: [],
    after: [
      {
        heading: "One hard decision",
        pick: "Give every chat its own process.",
        body: [
          "Admiral could have been a nicer window around one terminal session. Instead, each chat runs its own copy of Claude Code, with its own history.",
          "That meant building a session manager to keep them all going. When you come back to a chat, it replays whatever happened while you were away, so switching feels instant.",
        ],
      },
      {
        heading: "Made for the Mac",
        body: [
          "AppKit runs the windows; SwiftUI draws what’s inside. It uses system colors and materials, so it follows light and dark mode, and common actions have keyboard shortcuts.",
          "Your projects and chats stay on your Mac. If a background chat needs you, you get a notification.",
        ],
      },
      {
        heading: "What’s next",
        body: [
          "Support for more AI agents, deeper Xcode integration, and conversations that can branch and merge.",
        ],
      },
    ],
  },
  {
    slug: "contest-every-race",
    name: "Contest Every Race",
    year: 2025,
    kind: "Websites",
    featured: false,
    line: "A website its own team can run.",
    tag: "A website its team can run themselves",
    icon: images.iconCer,
    cover: { ...images.cer, alt: "Contest Every Race homepage on a turquoise field" },
    coverClass: "[view-transition-name:cover-cer]",
    facts: [
      role("Webflow development"),
      { icon: "swatches", label: "Brand", value: "Studio Lake" },
    ],
    madeWith: [tools.webflow, tools.figma],
    link: { label: "Visit contesteveryrace.com", href: "https://contesteveryrace.com/" },
    before: [
      {
        heading: "The job",
        body: [
          "Contest Every Race had a new identity from Studio Lake and needed a site to match. It also needed to change often, without an engineer every time.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "A set of reusable components in Webflow, connected to its CMS. Marketing and communications can put together new pages from parts that already fit the brand.",
        ],
      },
      {
        heading: "One hard decision",
        pick: "Webflow, when the plan was WordPress.",
        body: [
          "Movement\u00a0Labs’ other sites already lived in Webflow. WordPress would have been a second system to look after, so I moved the project over early on.",
          "The risk was Webflow’s Components, which had only just come out. I used them for the whole site, with guardrails: the team builds its own pages, from parts that already fit the brand.",
        ],
      },
      {
        heading: "How it went",
        body: [
          "It launched on schedule in July\u00a02025, and the team now creates and manages pages on its own.",
        ],
      },
    ],
    numbers: [],
    features: [],
    gallery: [],
    after: [],
  },
  {
    slug: "swiftflow",
    name: "SwiftFlow",
    year: 2024,
    kind: "Apps",
    featured: true,
    line: "Draw a Mac or iPhone app. Get real SwiftUI.",
    tag: "Build SwiftUI apps visually",
    icon: images.iconSwiftflow,
    cover: { ...images.swiftflow, alt: "SwiftFlow editor window on an orange field" },
    coverClass: "[view-transition-name:cover-swiftflow]",
    facts: [role("Design & engineering"), platform("macOS")],
    madeWith: [{ ...tools.swift, name: "SwiftUI & SwiftData" }],
    link: { label: "Visit swiftflow.app", href: "https://swiftflow.app" },
    before: [
      {
        heading: "Why I made it",
        body: [
          "Design tools stop at pictures of an app. No-code tools make apps, but not code you’d want to keep.",
          "SwiftFlow treats SwiftUI as the source of truth, so what you draw is what you ship.",
        ],
      },
    ],
    numbers: [],
    features: [
      {
        icon: "layers",
        image: { ...images.swiftflowViews, alt: "SwiftFlow sidebar listing views and data models" },
        heading: "Views, data and logic together",
        body: "Lay out screens, define your models and connect them, all in one project for iPhone, iPad and Mac.",
      },
      {
        icon: "artifact",
        image: { ...images.swiftflowCanvas, alt: "A blank device on the SwiftFlow canvas" },
        heading: "A canvas that tells the truth",
        body: "Real components, laid out the way SwiftUI lays them out. No placeholders standing in for the real thing.",
      },
    ],
    gallery: [],
    after: [
      {
        heading: "One hard decision",
        pick: "Show SwiftUI instead of hiding it.",
        body: [
          "Many no-code tools cover up the platform underneath. I built SwiftFlow on SwiftUI’s own ideas: views, modifiers and state.",
          "So the canvas works the way the code does, and you can write your own Swift when the visual tools run out.",
        ],
      },
      {
        heading: "Yours to keep",
        body: [
          "Export clean SwiftUI, open it in Xcode and carry on. Nothing you make depends on SwiftFlow to run.",
        ],
      },
    ],
  },
  {
    slug: "hispanic-heritage-month",
    name: "Hispanic Heritage Month",
    year: 2023,
    kind: "Campaigns",
    featured: false,
    line: "A campaign that thanked people, and grew.",
    tag: "A volunteer campaign for Movement Labs",
    icon: images.iconHhm,
    cover: { ...images.hhm, alt: "Hispanic Heritage Month artwork with bright flowers on purple" },
    coverClass: "[view-transition-name:cover-hhm]",
    facts: [
      role("Campaign lead & design"),
      { icon: "organization", label: "For", value: "Movement Labs" },
    ],
    madeWith: [tools.figma],
    before: [
      {
        heading: "The idea",
        body: [
          "Celebrate Latino organizers, and give people a clear way to join them. Public posts brought new volunteers in; monthly badges gave them a reason to stay.",
        ],
      },
    ],
    numbers: [
      { icon: "volunteer", value: "25%", label: "more volunteers" },
      {
        icon: "timer",
        value: "4\u00a0hours",
        label: "average monthly texting per volunteer, up from 1",
      },
      { icon: "donation", value: "15%", label: "higher average donation" },
    ],
    features: [],
    gallery: [
      { ...images.post1, alt: "Campaign announcement post" },
      { ...images.post2, alt: "Voter registration post" },
      { ...images.post3, alt: "Post highlighting the organization Mijente" },
      { ...images.badgeMentor, alt: "Top Mentor badge" },
      { ...images.badgeSharer, alt: "Top Sharer badge" },
      { ...images.badgeTexter, alt: "Top Texter badge" },
    ],
    after: [
      {
        heading: "One hard decision",
        pick: "Spend effort on the people already here.",
        body: [
          "A heritage month campaign could have been posts alone. I led this one, and paired the posts with monthly badges for volunteers who finished activities, gave more time and kept showing up.",
          "I shared them in the volunteers’ own Slack channel, where people could cheer each other on.",
        ],
      },
    ],
  },
];

export const filters = [
  { label: "All", param: null, kind: null, icon: "mosaic" },
  { label: "Apps", param: "apps", kind: "Apps", icon: "app-window" },
  { label: "Websites", param: "websites", kind: "Websites", icon: "browser" },
  { label: "Campaigns", param: "campaigns", kind: "Campaigns", icon: "outreach" },
] as const satisfies {
  label: string;
  param: string | null;
  kind: Kind | null;
  icon: IconName;
}[];

export const projectsPage = {
  title: "Projects",
  lead: "Apps, websites and campaigns, newest first.",
  description: "Mac apps, websites and campaigns by Kevin Perez, a design engineer in Milwaukee.",
  listLabel: "All projects",
  filterLabel: "Filter projects",
  count: (n: number) => `${n} project${n === 1 ? "" : "s"}`,
  yearLabel: "Year",
  madeWithLabel: "Made with",
  nextLabel: "Next project",
};

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

// The one after this in the list, going back to the first after the last.
export function nextProject(project: Project): Project {
  return projects[(projects.indexOf(project) + 1) % projects.length] ?? project;
}

// An unknown filter shows everything.
export function filterProjects(param: string | null) {
  const filter = filters.find((item) => item.param === param) ?? filters[0];
  return {
    filter,
    shown: filter.kind ? projects.filter((project) => project.kind === filter.kind) : projects,
  };
}

import type { IconName } from "~/components/icon-shapes";
import { images, type SiteImage } from "./images";

type Entry = { name: string; years: string; detail: string };

const jobs: (Entry & { logo: SiteImage })[] = [
  {
    name: "Movement Labs",
    years: "2021–now",
    detail:
      "Senior UI/UX Engineer since 2026. Joined as an Operations Associate and became a UI/UX Engineer in 2023. Web apps for voter outreach, fundraising and volunteers, often on election deadlines.",
    logo: images.coMovementlabs,
  },
  {
    name: "Reparadise",
    years: "2021",
    detail:
      "Office Manager. Automated scheduling and internal systems for a busy service business.",
    logo: images.coReparadise,
  },
  {
    name: "Inclan Communications",
    years: "2015–2020",
    detail:
      "Project Manager. Led web, mobile and design projects for agency clients and internal products.",
    logo: images.coInclan,
  },
  {
    name: "Avval Software",
    years: "2013–2015",
    detail: "Founder. Designed and built a learning management system for public schools.",
    logo: images.coAvval,
  },
];

const education: (Entry & { icon: IconName })[] = [
  {
    name: "BS, Computer Science",
    years: "2013",
    detail: "Utah Valley University",
    icon: "school",
  },
  { name: "AS, Graphic Design", years: "2011", detail: "Utah Valley University", icon: "school" },
  {
    name: "Certified Associate in Project Management",
    years: "2026",
    detail: "Project Management Institute",
    icon: "certified",
  },
  { name: "Google UX Design Certificate", years: "2026", detail: "Google", icon: "certified" },
  { name: "Data Analytics", years: "2020", detail: "Snow College", icon: "certified" },
];

const values: { icon: IconName; name: string; detail: string }[] = [
  {
    icon: "finish-flag",
    name: "Finish it",
    detail: "A small thing that ships beats a big thing that almost did.",
  },
  {
    icon: "favorite",
    name: "Make it kind to use",
    detail: "Clear words, sensible defaults, and nobody left out.",
  },
  {
    icon: "storm",
    name: "Build for the hardest day",
    detail: "If it holds up the week before an election, it holds up.",
  },
];

export const about = {
  title: "Hi, I’m Kevin.",
  character: "Cartoon Kevin looking over the top of a laptop",
  lead: "I’m a design engineer in Milwaukee. I like taking a thing from first sketch to finished product.",
  pageTitle: "About",
  description:
    "Kevin Perez is a design engineer in Milwaukee with degrees in graphic design and computer science.",
  story: {
    heading: "How I got here",
    body: [
      "I studied graphic design, then computer science. I founded an ed-tech startup, ran projects at an agency, and managed operations before moving into engineering. Each one taught me something the others couldn’t.",
      "At Movement\u00a0Labs, I’ve worked on outreach and fundraising tools for campaigns and grassroots groups, including systems that handled millions of messages in the days before an election.",
      "On my own time, I make Mac apps. I’m also building Civics\u00a0Lab, a set of tools for campaigns and civic organizations.",
    ],
  },
  background: "Experience and education",
  experience: {
    heading: "Experience",
    link: { label: "LinkedIn", href: "https://www.linkedin.com/in/kevinperezut/" },
    jobs,
  },
  education: { heading: "Education & certificates", entries: education },
  toolkit: "Toolkit",
  places: {
    heading: "Three places I’ve called home",
    list: [
      {
        name: "San\u00a0Diego",
        years: "1993–2000",
        image: { ...images.sanDiego, alt: "San Diego skyline at dusk" },
      },
      {
        name: "Provo",
        years: "2000–2024",
        image: { ...images.provo, alt: "Provo in front of snowy mountains" },
      },
      {
        name: "Milwaukee",
        years: "2024–now",
        image: { ...images.milwaukee, alt: "Milwaukee skyline at night" },
      },
    ],
  },
  values: { heading: "How I work", list: values },
};

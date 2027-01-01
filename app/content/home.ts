import { images, type SiteImage } from "./images";

const ideas: [string, ...string[]] = [
  "a Mac app",
  "a campaign site",
  "a design team",
  "something new",
];

const toolRows: SiteImage[][] = [
  [
    images.toolFigma,
    images.toolAdmiral,
    images.toolSketch,
    images.toolHhm,
    images.toolSvelte,
    images.toolRemix,
  ],
  [
    images.toolGooglecloud,
    images.toolDocker,
    images.toolSwiftflow,
    images.toolSupabase,
    images.toolCer,
    images.toolFirebase,
  ],
];

export const home = {
  title: "I design and build software.",
  // Two lines, on purpose.
  lead: ["Half designer, half engineer.", "All\u00a0the\u00a0way to\u00a0finished."],
  work: "See My Work",
  contact: "Get in Touch",
  character: "Cartoon Kevin peeking over the edge and waving",
  featured: "Featured projects",
  allProjects: "See All Projects",
  halves: {
    heading: "Both halves of the job",
    body: "I hold degrees in graphic design and computer science, and I’ve spent my career using both. Today I’m a senior UI/UX engineer at Movement\u00a0Labs.",
    about: "More about me",
    experience: "See my experience",
    toolRows,
  },
};

// The box at the end of most pages. The visitor's words start an email.
export const ideaBox = {
  label: "I’m building",
  ideas,
  help: "Finish the sentence, and I’ll take it from there.",
  button: "Get in Touch",
};

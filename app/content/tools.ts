import { images, type SiteImage } from "./images";

export type Tool = { name: string; image: SiteImage };

export const tools = {
  swift: { name: "Swift & SwiftUI", image: images.toolSwift },
  svelte: { name: "Svelte", image: images.toolSvelte },
  remix: { name: "Remix", image: images.toolRemix },
  tailwind: { name: "Tailwind CSS", image: images.toolTailwindcss },
  supabase: { name: "Supabase", image: images.toolSupabase },
  firebase: { name: "Firebase", image: images.toolFirebase },
  docker: { name: "Docker", image: images.toolDocker },
  googleCloud: { name: "Google Cloud", image: images.toolGooglecloud },
  webflow: { name: "Webflow", image: images.toolWebflow },
  figma: { name: "Figma", image: images.toolFigma },
  sketch: { name: "Sketch", image: images.toolSketch },
  zed: { name: "Zed", image: images.toolZed },
  asana: { name: "Asana", image: images.toolAsana },
} satisfies Record<string, Tool>;

// The Toolkit on the About page, in this order.
export const toolkit: Tool[] = Object.values(tools);

// Every image the pages use, with its real size so nothing shifts as it loads.

import admiral from "~/images/admiral.jpg";
import admiralChats from "~/images/admiral-chats.jpg";
import admiralComposer from "~/images/admiral-composer.jpg";
import admiralIcon from "~/images/admiral-icon.webp";
import badgeMentor from "~/images/badge-mentor.webp";
import badgeSharer from "~/images/badge-sharer.webp";
import badgeTexter from "~/images/badge-texter.webp";
import cer from "~/images/cer.jpg";
import coAvval from "~/images/co-avval.webp";
import coInclan from "~/images/co-inclan.webp";
import coMovementlabs from "~/images/co-movementlabs.webp";
import coReparadise from "~/images/co-reparadise.webp";
import hhm from "~/images/hhm.jpg";
import iconCer from "~/images/icon-cer.webp";
import iconHhm from "~/images/icon-hhm.webp";
import iconSwiftflow from "~/images/icon-swiftflow.webp";
import milwaukee from "~/images/milwaukee.jpg";
import post1 from "~/images/post1.jpg";
import post2 from "~/images/post2.jpg";
import post3 from "~/images/post3.jpg";
import provo from "~/images/provo.jpg";
import sanDiego from "~/images/san-diego.jpg";
import swiftflow from "~/images/swiftflow.jpg";
import swiftflowCanvas from "~/images/swiftflow-canvas.jpg";
import swiftflowViews from "~/images/swiftflow-views.jpg";
import toolAdmiral from "~/images/tool-admiral.webp";
import toolAsana from "~/images/tool-asana.webp";
import toolCer from "~/images/tool-cer.webp";
import toolDocker from "~/images/tool-docker.webp";
import toolFigma from "~/images/tool-figma.webp";
import toolFirebase from "~/images/tool-firebase.webp";
import toolGooglecloud from "~/images/tool-googlecloud.webp";
import toolHhm from "~/images/tool-hhm.webp";
import toolRemix from "~/images/tool-remix.webp";
import toolSketch from "~/images/tool-sketch.webp";
import toolSupabase from "~/images/tool-supabase.webp";
import toolSvelte from "~/images/tool-svelte.webp";
import toolSwift from "~/images/tool-swift.webp";
import toolSwiftflow from "~/images/tool-swiftflow.webp";
import toolTailwindcss from "~/images/tool-tailwindcss.webp";
import toolWebflow from "~/images/tool-webflow.webp";
import toolZed from "~/images/tool-zed.webp";

export type SiteImage = { src: string; width: number; height: number };

export const images = {
  admiralChats: { src: admiralChats, width: 1100, height: 660 },
  admiralComposer: { src: admiralComposer, width: 1100, height: 660 },
  admiralIcon: { src: admiralIcon, width: 320, height: 320 },
  admiral: { src: admiral, width: 2200, height: 811 },
  badgeMentor: { src: badgeMentor, width: 500, height: 500 },
  badgeSharer: { src: badgeSharer, width: 500, height: 500 },
  badgeTexter: { src: badgeTexter, width: 500, height: 500 },
  cer: { src: cer, width: 2200, height: 811 },
  coAvval: { src: coAvval, width: 192, height: 192 },
  coInclan: { src: coInclan, width: 192, height: 192 },
  coMovementlabs: { src: coMovementlabs, width: 192, height: 192 },
  coReparadise: { src: coReparadise, width: 192, height: 192 },
  hhm: { src: hhm, width: 2000, height: 737 },
  iconCer: { src: iconCer, width: 320, height: 320 },
  iconHhm: { src: iconHhm, width: 320, height: 320 },
  iconSwiftflow: { src: iconSwiftflow, width: 320, height: 320 },
  milwaukee: { src: milwaukee, width: 1800, height: 691 },
  post1: { src: post1, width: 900, height: 900 },
  post2: { src: post2, width: 900, height: 900 },
  post3: { src: post3, width: 900, height: 900 },
  provo: { src: provo, width: 1100, height: 868 },
  sanDiego: { src: sanDiego, width: 1100, height: 868 },
  swiftflowCanvas: { src: swiftflowCanvas, width: 1100, height: 660 },
  swiftflowViews: { src: swiftflowViews, width: 1100, height: 660 },
  swiftflow: { src: swiftflow, width: 2200, height: 811 },
  toolAdmiral: { src: toolAdmiral, width: 240, height: 240 },
  toolAsana: { src: toolAsana, width: 192, height: 192 },
  toolCer: { src: toolCer, width: 240, height: 240 },
  toolDocker: { src: toolDocker, width: 240, height: 240 },
  toolFigma: { src: toolFigma, width: 240, height: 240 },
  toolFirebase: { src: toolFirebase, width: 240, height: 240 },
  toolGooglecloud: { src: toolGooglecloud, width: 240, height: 240 },
  toolHhm: { src: toolHhm, width: 240, height: 240 },
  toolRemix: { src: toolRemix, width: 240, height: 240 },
  toolSketch: { src: toolSketch, width: 240, height: 240 },
  toolSupabase: { src: toolSupabase, width: 240, height: 240 },
  toolSvelte: { src: toolSvelte, width: 240, height: 240 },
  toolSwift: { src: toolSwift, width: 240, height: 240 },
  toolSwiftflow: { src: toolSwiftflow, width: 240, height: 240 },
  toolTailwindcss: { src: toolTailwindcss, width: 240, height: 240 },
  toolWebflow: { src: toolWebflow, width: 240, height: 240 },
  toolZed: { src: toolZed, width: 240, height: 240 },
} satisfies Record<string, SiteImage>;

// Written by `bun run images`. Every image the pages use, with its real size
// so nothing shifts as it loads.

import admiral640 from "~/images/admiral-640.webp";
import admiral1080 from "~/images/admiral-1080.webp";
import admiral1440 from "~/images/admiral-1440.webp";
import admiral2240 from "~/images/admiral-2240.webp";
import admiralChats360 from "~/images/admiral-chats-360.webp";
import admiralChats720 from "~/images/admiral-chats-720.webp";
import admiralChats900 from "~/images/admiral-chats-900.webp";
import admiralComposer360 from "~/images/admiral-composer-360.webp";
import admiralComposer435 from "~/images/admiral-composer-435.webp";
import badgeMentor360 from "~/images/badge-mentor-360.webp";
import badgeMentor720 from "~/images/badge-mentor-720.webp";
import badgeMentor1080 from "~/images/badge-mentor-1080.webp";
import badgeSharer360 from "~/images/badge-sharer-360.webp";
import badgeSharer720 from "~/images/badge-sharer-720.webp";
import badgeSharer1080 from "~/images/badge-sharer-1080.webp";
import badgeTexter360 from "~/images/badge-texter-360.webp";
import badgeTexter720 from "~/images/badge-texter-720.webp";
import badgeTexter1080 from "~/images/badge-texter-1080.webp";
import cer640 from "~/images/cer-640.webp";
import cer1080 from "~/images/cer-1080.webp";
import cer1440 from "~/images/cer-1440.webp";
import cer2240 from "~/images/cer-2240.webp";
import characterCall430 from "~/images/character-call-430.webp";
import characterCall860 from "~/images/character-call-860.webp";
import characterHello300 from "~/images/character-hello-300.webp";
import characterHello600 from "~/images/character-hello-600.webp";
import characterHello800 from "~/images/character-hello-800.webp";
import characterLaptop430 from "~/images/character-laptop-430.webp";
import characterLaptop860 from "~/images/character-laptop-860.webp";
import characterWave330 from "~/images/character-wave-330.webp";
import characterWave660 from "~/images/character-wave-660.webp";
import characterWave990 from "~/images/character-wave-990.webp";
import hhm640 from "~/images/hhm-640.webp";
import hhm1080 from "~/images/hhm-1080.webp";
import hhm1440 from "~/images/hhm-1440.webp";
import hhm2240 from "~/images/hhm-2240.webp";
import admiralIcon from "~/images/icons/admiral-icon.webp";
import coAvval from "~/images/icons/co-avval.webp";
import coInclan from "~/images/icons/co-inclan.webp";
import coMovementlabs from "~/images/icons/co-movementlabs.webp";
import coReparadise from "~/images/icons/co-reparadise.webp";
import iconCer from "~/images/icons/icon-cer.webp";
import iconHhm from "~/images/icons/icon-hhm.webp";
import iconSwiftflow from "~/images/icons/icon-swiftflow.webp";
import toolAdmiral from "~/images/icons/tool-admiral.webp";
import toolAsana from "~/images/icons/tool-asana.webp";
import toolCer from "~/images/icons/tool-cer.webp";
import toolDocker from "~/images/icons/tool-docker.webp";
import toolFigma from "~/images/icons/tool-figma.webp";
import toolFirebase from "~/images/icons/tool-firebase.webp";
import toolGooglecloud from "~/images/icons/tool-googlecloud.webp";
import toolHhm from "~/images/icons/tool-hhm.webp";
import toolRemix from "~/images/icons/tool-remix.webp";
import toolSketch from "~/images/icons/tool-sketch.webp";
import toolSupabase from "~/images/icons/tool-supabase.webp";
import toolSvelte from "~/images/icons/tool-svelte.webp";
import toolSwift from "~/images/icons/tool-swift.webp";
import toolSwiftflow from "~/images/icons/tool-swiftflow.webp";
import toolTailwindcss from "~/images/icons/tool-tailwindcss.webp";
import toolWebflow from "~/images/icons/tool-webflow.webp";
import toolZed from "~/images/icons/tool-zed.webp";
import milwaukee400 from "~/images/milwaukee-400.webp";
import milwaukee800 from "~/images/milwaukee-800.webp";
import milwaukee1200 from "~/images/milwaukee-1200.webp";
import post1360 from "~/images/post1-360.webp";
import post1720 from "~/images/post1-720.webp";
import post11080 from "~/images/post1-1080.webp";
import post2360 from "~/images/post2-360.webp";
import post2720 from "~/images/post2-720.webp";
import post21080 from "~/images/post2-1080.webp";
import post3360 from "~/images/post3-360.webp";
import post3720 from "~/images/post3-720.webp";
import post31080 from "~/images/post3-1080.webp";
import provo400 from "~/images/provo-400.webp";
import provo800 from "~/images/provo-800.webp";
import provo1200 from "~/images/provo-1200.webp";
import sanDiego400 from "~/images/san-diego-400.webp";
import sanDiego800 from "~/images/san-diego-800.webp";
import sanDiego1200 from "~/images/san-diego-1200.webp";
import swiftflow640 from "~/images/swiftflow-640.webp";
import swiftflow1080 from "~/images/swiftflow-1080.webp";
import swiftflow1440 from "~/images/swiftflow-1440.webp";
import swiftflow2240 from "~/images/swiftflow-2240.webp";
import swiftflowCanvas360 from "~/images/swiftflow-canvas-360.webp";
import swiftflowCanvas720 from "~/images/swiftflow-canvas-720.webp";
import swiftflowCanvas900 from "~/images/swiftflow-canvas-900.webp";
import swiftflowViews360 from "~/images/swiftflow-views-360.webp";
import swiftflowViews720 from "~/images/swiftflow-views-720.webp";
import swiftflowViews750 from "~/images/swiftflow-views-750.webp";

export type SiteImage = { src: string; srcSet?: string; width: number; height: number };

export const images = {
  admiralChats: {
    src: admiralChats900,
    srcSet: `${admiralChats360} 360w, ${admiralChats720} 720w, ${admiralChats900} 900w`,
    width: 900,
    height: 540,
  },
  admiralComposer: {
    src: admiralComposer435,
    srcSet: `${admiralComposer360} 360w, ${admiralComposer435} 435w`,
    width: 435,
    height: 261,
  },
  admiral: {
    src: admiral2240,
    srcSet: `${admiral640} 640w, ${admiral1080} 1080w, ${admiral1440} 1440w, ${admiral2240} 2240w`,
    width: 2240,
    height: 826,
  },
  badgeMentor: {
    src: badgeMentor1080,
    srcSet: `${badgeMentor360} 360w, ${badgeMentor720} 720w, ${badgeMentor1080} 1080w`,
    width: 1080,
    height: 1080,
  },
  badgeSharer: {
    src: badgeSharer1080,
    srcSet: `${badgeSharer360} 360w, ${badgeSharer720} 720w, ${badgeSharer1080} 1080w`,
    width: 1080,
    height: 1080,
  },
  badgeTexter: {
    src: badgeTexter1080,
    srcSet: `${badgeTexter360} 360w, ${badgeTexter720} 720w, ${badgeTexter1080} 1080w`,
    width: 1080,
    height: 1080,
  },
  cer: {
    src: cer2240,
    srcSet: `${cer640} 640w, ${cer1080} 1080w, ${cer1440} 1440w, ${cer2240} 2240w`,
    width: 2240,
    height: 826,
  },
  characterCall: {
    src: characterCall860,
    srcSet: `${characterCall430} 430w, ${characterCall860} 860w`,
    width: 860,
    height: 860,
  },
  characterHello: {
    src: characterHello800,
    srcSet: `${characterHello300} 300w, ${characterHello600} 600w, ${characterHello800} 800w`,
    width: 800,
    height: 800,
  },
  characterLaptop: {
    src: characterLaptop860,
    srcSet: `${characterLaptop430} 430w, ${characterLaptop860} 860w`,
    width: 860,
    height: 860,
  },
  characterWave: {
    src: characterWave990,
    srcSet: `${characterWave330} 330w, ${characterWave660} 660w, ${characterWave990} 990w`,
    width: 990,
    height: 421,
  },
  hhm: {
    src: hhm2240,
    srcSet: `${hhm640} 640w, ${hhm1080} 1080w, ${hhm1440} 1440w, ${hhm2240} 2240w`,
    width: 2240,
    height: 826,
  },
  milwaukee: {
    src: milwaukee1200,
    srcSet: `${milwaukee400} 400w, ${milwaukee800} 800w, ${milwaukee1200} 1200w`,
    width: 1200,
    height: 900,
  },
  post1: {
    src: post11080,
    srcSet: `${post1360} 360w, ${post1720} 720w, ${post11080} 1080w`,
    width: 1080,
    height: 1080,
  },
  post2: {
    src: post21080,
    srcSet: `${post2360} 360w, ${post2720} 720w, ${post21080} 1080w`,
    width: 1080,
    height: 1080,
  },
  post3: {
    src: post31080,
    srcSet: `${post3360} 360w, ${post3720} 720w, ${post31080} 1080w`,
    width: 1080,
    height: 1080,
  },
  provo: {
    src: provo1200,
    srcSet: `${provo400} 400w, ${provo800} 800w, ${provo1200} 1200w`,
    width: 1200,
    height: 900,
  },
  sanDiego: {
    src: sanDiego1200,
    srcSet: `${sanDiego400} 400w, ${sanDiego800} 800w, ${sanDiego1200} 1200w`,
    width: 1200,
    height: 900,
  },
  swiftflowCanvas: {
    src: swiftflowCanvas900,
    srcSet: `${swiftflowCanvas360} 360w, ${swiftflowCanvas720} 720w, ${swiftflowCanvas900} 900w`,
    width: 900,
    height: 540,
  },
  swiftflowViews: {
    src: swiftflowViews750,
    srcSet: `${swiftflowViews360} 360w, ${swiftflowViews720} 720w, ${swiftflowViews750} 750w`,
    width: 750,
    height: 450,
  },
  swiftflow: {
    src: swiftflow2240,
    srcSet: `${swiftflow640} 640w, ${swiftflow1080} 1080w, ${swiftflow1440} 1440w, ${swiftflow2240} 2240w`,
    width: 2240,
    height: 826,
  },
  admiralIcon: { src: admiralIcon, width: 320, height: 320 },
  coAvval: { src: coAvval, width: 192, height: 192 },
  coInclan: { src: coInclan, width: 192, height: 192 },
  coMovementlabs: { src: coMovementlabs, width: 192, height: 192 },
  coReparadise: { src: coReparadise, width: 192, height: 192 },
  iconCer: { src: iconCer, width: 320, height: 320 },
  iconHhm: { src: iconHhm, width: 320, height: 320 },
  iconSwiftflow: { src: iconSwiftflow, width: 320, height: 320 },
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

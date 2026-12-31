import { fit } from "../app/character/frame";
import { behindLaptop, callMe, hello, waving } from "../app/character/poses";
import { buildGeometry, create } from "../app/character/rig";

// Runs in Chrome for scripts/character-images.ts and draws one pose. The pose and
// size come in the address, because headless Chrome reports a shorter window
// than the picture it saves.
const poses = { waving, hello, callMe, behindLaptop };
const [name, width, height] = location.hash.slice(1).split(",");
const canvas = document.body.appendChild(document.createElement("canvas"));
const work = buildGeometry({ fine: true, hand: name === "callMe" ? "call" : "open" });
let step = work.next();
while (!step.done) step = work.next();
const rig = create(canvas, step.value);
fit(rig, Number(width), Number(height), 1);
rig.apply(poses[name as keyof typeof poses]);
rig.render();

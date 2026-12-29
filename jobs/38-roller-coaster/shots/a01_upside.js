// Roller coaster talakindulugaa veltundi: a roller coaster goes upside down.
import { Wd, loopPts, parkS, say, show, trackG } from './coaster.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = trackG(loopPts(), { cw: .72 }), a = G.userData.find(-.7);
  return show(stage, dur, { set: st => parkS(st), cam: [3.0, 9.9, 8.8], items: [{ o: G, at: [0, 2.2, .4] }, say('ROLLER COASTER', 0, 5.85, 0.15, '#2f7fd0', { hide: 1.00 }), say('UPSIDE DOWN!', 0, 5.85, 1.10, '#e01b1b')], f: t => G.userData.set(a - 1.0 + t * 2.75), shake: [1.20] });
}

// Akkada rojuki padahaaru saarlu sooryudu udayistaadu: there the sun rises sixteen times a day.
import { Wd, clamp01, say, show, spaceS, sunsP } from './spc.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const N = sunsP(3.6);
  return show(stage, dur, { set: st => spaceS(st, false), cam: [3.0, 9.6, 8.3], items: [{ o: N, at: [0, 3.6, .5] }, say('IN ONE DAY...', 0, 5.75, 0.10, '#2f7fd0', { hide: 1.28 }), say('16 SUNRISES!', 0, 5.75, 1.32, '#e01b1b')], f: t => N.userData.set(clamp01((t - 0.20) / 2.6)) });
}

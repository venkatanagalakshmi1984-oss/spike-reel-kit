// Ekkinatte, okko mukka teesestoo kindaki digutundi: the same way it went up, one piece at a time.
import { Wd, arrow2, clamp01, craneG, say, show, siteS } from './crane.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(6, 3.2, 'happy', .6);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.5], items: [{ o: C, at: [0, .75, .5] }, { o: arrow2(1.0, '#e01b1b'), at: [-1.45, 2.4, .9], rot: -Math.PI / 2, pop: 2.47, bob: [.14, 8] }, say('SAME WAY IT CAME UP', 0, 5.85, 0.13, '#2f7fd0', { hide: 1.27 }), say('ONE PIECE AT A TIME', 0, 5.85, 1.31, '#e01b1b')], f: t => { const k = 6 - 4 * clamp01((t - 1.37) / 2); C.userData.set(Math.floor(k), (k % 1) * .58); } });
}

// Kaani tirigi vaste mallee maamoole: but when he comes back, normal again.
import { Wd, clamp01, growP, homeS, say, show } from './spc.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const H = growP(3.4); H.userData.set(1);
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.2], items: [{ o: H, at: [0, 3.15, .8] }, say('BUT BACK ON EARTH...', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.33 }), say('NORMAL AGAIN!', 0, 5.7, 1.39, '#8338ec')], shake: [1.73], f: t => H.userData.set(1 - clamp01((t - 0.73) / .7)) });
}

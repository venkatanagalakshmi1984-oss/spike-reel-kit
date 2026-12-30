// Tankulu full, neellannee bayatiki: tanks full, all the water outside.
import { Wd, clamp01, poolB, say, show, skyS } from './sub.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = poolB(3.8);
  return show(stage, dur, { set: st => skyS(st), cam: [2.9, 9.6, 8.2], items: [{ o: P, at: [0, 3.0, .5] }, say('TANKS: FULL!', 0, 5.75, 0.10, '#e01b1b', { hide: 1.40 }), say('ALL THE WATER: OUT!', 0, 5.75, 1.44, '#2f7fd0')], shake: [[0.40, .1], 2.10], f: t => P.userData.set(.3 + .7 * clamp01((t - 0.00) / 2.2)) });
}

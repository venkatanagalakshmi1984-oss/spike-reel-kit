// Padakondu vandala degreela mantalo ganta sepu pareeksha: tested for one hour in fire of 1100 degrees.
import { Wd, bbP, clamp01, flames, flat, say, show, thermo3 } from './bbox.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = thermo3(.8);
  return show(stage, dur, { set: ['flat', '#5a1a10', '#e0523a'], cam: [3.0, 9.6, 8.4], items: [{ o: bbP(2.5, 'worry', '#ff9a4a'), at: [-.3, 2.7, .5], mood: [[0, 'worry'], [1.87, 'smug']], jit: .012 }, { o: flames(3.9), at: [0, 1.4, .8], hop: [.12, 11] }, { o: T, at: [1.45, 3.7, .9] }, say('1100\u00b0C FIRE!', 0, 5.75, 0.27, '#ffd23c', { hide: 1.77 }), say('1 HOUR TEST', 0, 5.75, 1.83, '#ffffff')], f: t => T.userData.lv(.1 + .85 * clamp01((t - 0.07) / 1.0)) });
}

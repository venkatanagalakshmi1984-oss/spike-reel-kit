// Gattigaa brake veste chakram baagaa vedekkutundi: when braking hard the wheel gets very hot.
import { Wd, clamp01, flames, flat, gearP, say, show, thermo3 } from './ptyre.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = thermo3(.85), G = gearP(1.6, 'worry', { c: '#a8322a' });
  return show(stage, dur, { set: ['flat', '#5a1a10', '#e0523a'], cam: [3.0, 9.6, 8.4], items: [{ o: G, at: [-.4, 3.75, .5] }, { o: flames(2.2), at: [-.4, 1.75, .9], pop: 2.17, hop: [.1, 11] }, { o: T, at: [1.35, 3.1, .8] }, say('HARD BRAKING', 0, 5.8, 0.57, '#ffd23c', { z: 1.6, hide: 2.27 }), say('VERY HOT!', 0, 5.8, 2.31, '#ffffff', { z: 1.6 })], shake: [0.92], f: t => { T.userData.lv(.12 + .84 * clamp01((t - 1.17) / 1.7)); G.userData.turn(9 * (1 - Math.exp(-(t - 0.11) * 1.4))); } });
}

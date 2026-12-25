// Chaalaa vaatilo sumaaru aravai enimidi degreelu daatagaane: a thermometer rises to 68 degrees.
import { Wd, bulb3, clamp01, flat, say, show, thermo2 } from './sprink.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const th = thermo2(1.5); const b = bulb3(1.0, '#e01b1b', 'worry');
  return show(stage, dur, { set: ['flat', '#ffd9a8', '#ff7a4a'], cam: [3.2, 9.8, 8.8], items: [{ o: th, at: [-.9, 3.1, .3] }, { o: b, at: [.95, 2.8, .3], jit: .025 }, say('68\u00B0C', .7, 5.3, 1.72, '#e01b1b', { w: 2.4 })], shake: [1.77, 2.77, [3.17, .05]], f: t => { th.userData.lv(.15 + .8 * clamp01((t - 0.37) / 2.3)); b.userData.lv(clamp01((t - 0.37) / 2.3)); } });
}

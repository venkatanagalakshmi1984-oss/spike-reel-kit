// Ee gaali trick ni rendu vandala ella kritame: this air trick, two hundred years ago.
import { Wd, clamp01, counter, flat, say, show, ventT } from './pump.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.7, 1.2, '#14181c', '#ffd23c');
  return show(stage, dur, { set: ['flat', '#f1dfb8', '#b98a4e'], cam: [3.0, 9.6, 8.6], items: [{ o: ventT(3.3), at: [0, 2.3, .5], pop: 0.43 }, { o: C, at: [0, 4.2, .6] }, say('200 YEARS AGO!', 0, 5.7, 1.53, '#e01b1b')], f: t => C.userData.set(String(Math.round(200 * clamp01((t - 1.23) / .9)))) });
}

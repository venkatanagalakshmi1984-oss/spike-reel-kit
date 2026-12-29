// Sumaaru enabhai meeterla podugu: about 80 metres long.
import { Wd, clamp01, counter, rulerH, say, show, tbmS, tubeS } from './metro.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.9, .85, '#14181c', '#8dff6a');
  return show(stage, dur, { set: st => tubeS(st), cam: [3.0, 9.7, 8.5], items: [{ o: tbmS(3.5, 'smug'), at: [0, 3.05, .5] }, { o: rulerH(3.5), at: [-4.5, 2.05, .7], mv: [[0.03, 0.63, [0, 2.05, .7], 'out']] }, { o: C, at: [0, 4.6, .8], pop: 0.63 }, say('80 METRES LONG!', 0, 5.75, 0.83, '#e01b1b')], f: t => C.userData.set(Math.round(80 * clamp01((t - 0.63) / .7)) + ' m') });
}

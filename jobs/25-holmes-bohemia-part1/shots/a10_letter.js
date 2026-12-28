// Antalo oka uttaram: just then a letter arrives.
import { REACH, Wd, baker, letterP, say, show } from './holmes.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 8.9], who: [['holmes', -1.0, 3.0, 'wide up open REACH', { z: 1.0 }], ['watson', 1.05, 2.8, 'wide up open', { z: 1.2 }]], items: [{ o: letterP(1.7), at: [3.6, 5.6, 1.5], mv: [[0.23, 1.03, [.1, 4.0, 1.5], 'out']], rot: -.12, sway: [.1, 8] }, say('A LETTER!', 0, 5.6, 1.03, '#e01b1b')] });
}

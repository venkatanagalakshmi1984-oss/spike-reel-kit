// Marnaadu Holmes: next day Holmes goes behind a curtain to change.
import { Wd, baker, curtain, say, show } from './holmes.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 9.0], who: [['holmes', 0, 3.2, 'dot smug smirk ONE', { z: .5, hide: 1.07 }]], items: [{ o: curtain(2.5), at: [3.4, 2.1, .9], mv: [[0.57, 1.07, [0, 2.1, .9]]], sway: [.02, 12] }, say('NEXT DAY...', 0, 5.6, 0.21, '#2f7fd0')] });
}

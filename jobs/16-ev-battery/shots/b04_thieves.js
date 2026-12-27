// Dongalu dongalu ani arichaadu: he screams and imagines a thief running with a battery bag.
import { HOLD, Wd, road, say, show, thiefBag } from './ev.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.6, 8.8], who: [['mama', -1.05, 3.1, 'shock worried shout UP +sweat', { bob: .16, f: 14, z: 1.7 }], ['thief', 1.1, 1.7, 'smug - smirk HOLD', { y: 3.4, z: .9, pop: 0.30, bob: .15, f: 16 }]], items: [{ o: thiefBag(.9), at: [1.65, 4.6, 1.2], pop: 0.35, sway: [.1, 12] }, say('THIEVES!', 0, 5.9, 0.05, '#e01b1b')], shake: [0.05, 0.55] });
}

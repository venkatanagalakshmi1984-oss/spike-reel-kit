// Ee prasnatone Holmes uchchu vesaadu: with this question Holmes sets a trap.
import { REACH, Wd, baker, photoK, say, show, trapP } from './holmes.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.6, 8.6], who: [['holmes', -.95, 3.2, [[0, 'dot smug smirk THINK'], [2.06, 'happy smug grin REACH']], { z: .9 }]], items: [{ o: trapP(2.0), at: [.72, 2.75, 1.4], pop: 1.58 }, { o: photoK(.72), at: [.5, 3.75, 1.35], pop: 1.80, sway: [.06, 7] }, say('HOLMES\'S TRAP!', 0, 5.65, 2.06, '#e01b1b')], shake: [2.10] });
}

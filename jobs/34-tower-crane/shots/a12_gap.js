// Madhyalo khaalee: a gap in the middle.
import { Wd, climbG, ring, say, show, skyS } from './crane.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = climbG(4.0, 'worry', 1.15); C.userData.set(1, 0); 
  return show(stage, dur, { set: st => skyS(st, '#ffb86b', '#fff0d0'), cam: [3.0, 9.0, 7.9], items: [{ o: C, at: [0, 1.7, .4] }, { o: ring(1.5, '#e01b1b'), at: [0, 2.82, .9], pop: 0.18, pulse: [.06, 9] }, say('A GAP INSIDE!', 0, 5.6, 0.87, '#e01b1b')], shake: [0.93] });
}

// Tana chokkaa pattukuni paiki laagutunnaadu: he holds his own shirt and pulls it up.
import { HOLD, Wd, arrow2, homeS, say, show, stoolP } from './crane.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.0, 7.9], who: [['tata', 0, 2.5, 'wide angry - HOLD +sweat', { z: 1.1, y: 1.5, bob: .12, jit: .015 }]], items: [{ o: stoolP(1.3), at: [0, .8, 1.0] }, ...[-1, 1].map(s => ({ o: arrow2(.9, '#1f9d4d'), at: [s * 1.25, 2.9, .9], rot: Math.PI / 2, pop: 1.13, bob: [.16, 9] })), say('PULLING HIS SHIRT UP', 0, 5.5, 0.43, '#e01b1b')] });
}

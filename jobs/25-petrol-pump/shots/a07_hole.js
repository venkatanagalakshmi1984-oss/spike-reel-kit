// Oka chinna randhram: a tiny hole.
import { Wd, arrow2, endP, flat, ring, say, show } from './pump.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = endP(2.4);
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: P, at: [0, 3.6, .4] }, { o: ring(1.0), at: [-.3, 2.88, .9], pop: 0.70, pulse: [.06, 10] }, { o: arrow2(.85, '#e01b1b'), at: [-1.2, 2.88, .9], pop: 0.30, bob: [.08, 9] }, say('A TINY HOLE!', 0, 5.6, 0.80, '#e01b1b')], shake: [0.80] });
}

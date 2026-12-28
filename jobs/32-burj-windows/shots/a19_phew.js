// Hammayya aipoyindi: phew, finished.
import { Wd, dubS, say, show, starP, towP } from './burjw.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dubS(st), cam: [2.9, 9.6, 8.7], who: [['engineer', -1.0, 2.9, 'happy up grin UP', { z: 1.2, bob: .12 }]], items: [{ o: towP(1.6, 4.5, 'happy'), at: [.85, 2.8, .4] }, ...[[.2, 4.6], [1.5, 3.9], [1.55, 2.4]].map(([x, y], i) => ({ o: starP(.55), at: [x, y, .8], pop: 0.43 + i * .12, spin: 1.5 })), say('PHEW, DONE!', 0, 5.75, 0.99, '#1f9d4d', { z: 1.6 })] });
}

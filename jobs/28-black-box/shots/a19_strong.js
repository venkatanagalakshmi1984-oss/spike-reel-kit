// Adi chaalaa gattidi: it is very strong.
import { Wd, armsP, bbP, flat, say, show } from './bbox.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [3.0, 9.4, 8.4], items: [{ o: armsP(3.7), at: [0, 3.1, .3], hop: [.06, 10] }, { o: bbP(2.5, 'smug', '#ff5a1a'), at: [0, 2.7, .6], hop: [.06, 10] }, say('VERY STRONG!', 0, 5.6, 0.85, '#1c1612')], shake: [0.87] });
}

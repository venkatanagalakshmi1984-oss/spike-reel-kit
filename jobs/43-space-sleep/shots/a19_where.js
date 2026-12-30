// Mari neellu ekkadivi: where does the water come from.
import { Wd, ballW, cardQ, say, show, spaceS } from './spc.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => spaceS(st), cam: [3.0, 9.3, 8.1], items: [{ o: ballW(2.0, 'worry'), at: [0, 3.4, .5], bob: [.1, 4] }, { o: cardQ('?', .8), at: [1.2, 4.5, .8], pop: 0.60, sway: [.2, 6] }, say('WATER FROM WHERE?', 0, 5.6, 0.25, '#2f7fd0')] });
}

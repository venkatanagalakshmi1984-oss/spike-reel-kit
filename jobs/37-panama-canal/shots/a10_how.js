// Oda akkadiki elaa ekkaali: how can the ship climb there.
import { Wd, markQ, say, seaV, shipS, show, watF } from './canal.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => seaV(st, 960), cam: [3.0, 9.5, 8.3], items: [{ o: shipS(3.1, 'worry'), at: [0, 2.6, .5], bob: [.06, 4], jit: .012 }, { o: watF(6, 1.6), at: [0, 1.15, .8] }, { o: markQ(), at: [-.9, 4.55, .9], pop: 0.37, bob: [.1, 6] }, { o: markQ('#2f7fd0'), at: [.9, 4.55, .9], pop: 0.57, bob: [.1, 7] }, say('HOW TO CLIMB UP?', 0, 5.7, 0.67, '#e01b1b')] });
}

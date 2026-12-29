// Kaani madhyalo oka pedda sarassu: but there is a big lake in between.
import { Wd, lakeS, ring, say, shipS, show } from './canal.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => lakeS(st), cam: [3.0, 9.7, 8.5], items: [{ o: shipS(1.2, 'worry'), at: [-1.45, 2.3, .6], bob: [.05, 4] }, { o: ring(1.7, '#e01b1b'), at: [1.0, 3.75, .8], pop: 1.37, pulse: [.06, 8] }, say('BUT IN BETWEEN...', 0, 5.75, 0.37, '#2f7fd0', { hide: 1.32 }), say('A BIG LAKE!', 0, 5.75, 1.37, '#e01b1b')] });
}

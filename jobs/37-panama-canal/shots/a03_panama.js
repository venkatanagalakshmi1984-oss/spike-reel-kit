// Idi panama kaaluva: this is the Panama canal.
import { Wd, arrow2, mapS, ring, say, show } from './canal.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mapS(st), cam: [3.0, 9.8, 8.6], items: [{ o: ring(1.0, '#e01b1b'), at: [-.06, 3.68, .8], pop: 0.83, pulse: [.1, 8] }, { o: arrow2(1.0, '#ffd23c'), at: [-1.0, 3.2, .9], rot: .45, pop: 1.23, bob: [.08, 8] }, say('THE PANAMA CANAL', 0, 5.8, 0.77, '#e01b1b')], shake: [0.83] });
}

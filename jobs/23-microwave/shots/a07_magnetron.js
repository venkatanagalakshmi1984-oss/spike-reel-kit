// Lopala magnetron ane bhaagam: a part called the magnetron.
import { Wd, flat, magP, pop, say, show } from './micro.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e8e0ff', '#8f7fd0'], cam: [3.0, 9.6, 8.6], items: [{ o: magP(2.7, 'smug'), at: [0, 3.1, .4], pop: 0.30, hop: [.05, 10] }, say('MAGNETRON', 0, 5.7, 0.84, '#e01b1b')], shake: [0.90] });
}

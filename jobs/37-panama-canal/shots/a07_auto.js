// Acham maa oori auto anna tippinattu: just like our town's auto driver takes us around.
import { Wd, autoP, loopA, road, say, show } from './canal.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['road'], cam: [2.9, 9.6, 8.5], items: [{ o: loopA(2.2), at: [0, 4.3, .5], pop: 1.17 }, { o: autoP(2.6, 'smug'), at: [-3.4, 2.35, 1.0], mv: [[0.07, 0.97, [0, 2.35, 1.0], 'out']], jit: .02, hop: [.05, 10] }, say('LIKE OUR AUTO DRIVER!', 0, 5.75, 0.79, '#e01b1b')] });
}

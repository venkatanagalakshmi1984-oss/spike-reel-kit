// Burada pattina plate ante: a plate covered in mud.
import { Wd, dropM, flat, mudP, say, show } from './plate.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e8d5b5', '#a8783c'], cam: [3.0, 9.6, 8.6], items: [{ o: mudP(3.5), at: [0, 3.1, .4], pop: 0.02, sway: [.06, 6] }, ...[-1.0, .1, 1.1].map((x, i) => ({ o: dropM(.35), at: [x, 2.5, .8], mv: [[0.30 + i * .2, 1.00 + i * .2, [x, .5, .8], 'in']] })), say('MUDDY PLATE', 0, 5.5, 0.30, '#8a6a44')] });
}

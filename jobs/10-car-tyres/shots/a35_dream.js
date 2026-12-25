// Pachagaa perugutundanukuni: he dreams of a tree full of tyres.
import { Wd, flat, show, tree, tyreGuy } from './tyre.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9f6ff', '#9be0b0'], cam: [3.2, 10, 9.2], items: [{ o: tree(4.0), at: [0, 3.0, 0], grow: [0, 0.60, .2, 1] }, ...[[-.9, 4.3], [.7, 4.6], [-.1, 5.3], [.9, 3.8], [-.2, 4.0]].map(([x, y], i) => ({ o: tyreGuy(.95, 'new', 'happy'), at: [x, y, .6 + i * .02], pop: 0.60 + i * .12, sway: [.15, 8] }))], who: [['tata', -1.5, 1.9, 'happy up - UP', { z: 2.0 }]] });
}

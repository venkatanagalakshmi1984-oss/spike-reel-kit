// Peru tappu paapam: the name is wrong, poor thing.
import { Wd, board3, flat, line, pic, rodP, say, show } from './pencil.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.4, 8.4], items: [{ o: rodP(.85, 3.6, 'sad'), at: [-.7, 3.0, .5], sway: [.05, 5] }, { o: board3(1.7, 'LEAD'), at: [.85, 2.85, .8] }, { o: pic(700, 160, 1.7, g => { line(g, [[40, 130], [660, 30]], "#1c1612", 50); line(g, [[40, 130], [660, 30]], "#e01b1b", 30); }), at: [.85, 3.08, 1.0], pop: 0.40 }, say('WRONG NAME!', 0, 5.6, 0.40, '#e01b1b')], shake: [0.45] });
}

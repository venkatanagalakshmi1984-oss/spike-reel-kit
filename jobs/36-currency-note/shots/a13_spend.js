// Kharchu pettadaaniki: it is for spending.
import { Wd, bagS, flat, noteC, say, show } from './note.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.4, 8.3], items: [{ o: bagS(1.9), at: [.6, 2.9, .5], pop: 0.08, hop: [.1, 9] }, { o: noteC(1.6, 'worry'), at: [-1.9, 4.2, .8], mv: [[0.33, 1.03, [-.75, 3.6, .8], 'out']] }, say('FOR SPENDING!', 0, 5.65, 0.23, '#1f9d4d')] });
}

// Tarvaata printing: then the printing.
import { Wd, facS, noteC, pressM, say, show } from './note.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => facS(st), cam: [2.9, 9.5, 8.4], items: [{ o: pressM(3.4, 'happy'), at: [0, 3.45, .8], jit: .03 }, { o: noteC(1.2, 'happy'), at: [.2, 2.25, 1.1], mv: [[0.37, 1.27, [1.0, 2.2, 1.1]]] }, say('THEN, PRINTING', 0, 5.65, 0.57, '#2f7fd0')], shake: [0.77] });
}

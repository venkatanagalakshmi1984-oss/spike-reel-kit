// Aidu vandalu eppudu kaastaavu: when will you grow 500 notes.
import { Wd, cottonP, potP2, say, show, yardS } from './note.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => yardS(st), cam: [2.9, 9.3, 8.1], who: [['babai', -1.0, 3.0, 'wide angry open OPEN', { z: 1.0 }]], items: [{ o: potP2(1.6), at: [.85, 1.55, 1.0] }, { o: cottonP(1.9, 'worry'), at: [.85, 2.9, .8], jit: .02 }, say('WHEN WILL 500s GROW?', 0, 5.6, 0.27, '#e01b1b')], shake: [1.17] });
}

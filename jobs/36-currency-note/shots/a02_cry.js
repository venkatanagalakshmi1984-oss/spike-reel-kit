// Maa baabai edupu: Baabai cries.
import { HOLD, Wd, homeS, noteC, say, show } from './note.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.3, 8.2], who: [['babai', 0, 3.1, 'shock worried open HOLD +sweat', { z: 1.0, jit: .015 }]], items: [{ o: noteC(1.1, 'sad', { c: '#a9cf9c' }), at: [1.1, 3.6, .8], bob: [.06, 6] }, say('MY 500!!!', 0, 5.6, 0.43, '#e01b1b')], shake: [0.93] });
}

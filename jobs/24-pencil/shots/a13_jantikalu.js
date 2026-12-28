// Machchham jantikalu vattinatte: just like pressing jantikalu.
import { HOLD, Wd, flat, jall, say, show } from './pencil.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0c2', '#ff9a5c'], cam: [2.9, 9.6, 8.6], who: [['amma', -.9, 3.0, 'happy up grin HOLD', { z: 1.2, bob: .1 }]], items: [{ o: jall(1.7), at: [.85, 3.0, .8], pop: 1.10 }, say('LIKE JANTIKALU!', 0, 5.7, 1.23, '#e01b1b')] });
}

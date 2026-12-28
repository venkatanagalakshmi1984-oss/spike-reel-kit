// Aayana Bohemia raaju: he is the king of Bohemia.
import { KING, Wd, castle, say, show, yard } from './holmes.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [3.0, 9.8, 8.8], who: [['king', 0, 3.4, [[0, 'dot up smile hips'], [1.88, 'happy up grin wave']], { z: 1.4 }]], items: [{ o: castle(5.2), at: [0, 3.4, -2.2] }, say('KING OF BOHEMIA!', 0, 5.7, 1.04, '#e01b1b')] });
}

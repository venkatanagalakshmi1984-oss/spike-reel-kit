// Inta speed maa pelli photographer ki koodaa ledu: the wedding photographer is still setting up; the couple waits.
import { HOLD, Wd, garlandCouple, room, say, show, slr } from './plate.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.9], who: [['pilot', -1.0, 3.1, 'half worried wavy HOLD hat:none hair:none shirt:#8a6a44 +sweat', { z: 1.6 }]], items: [{ o: garlandCouple(1.9), at: [.9, 3.2, 1.2], sway: [.03, 3] }, { o: slr(.95), at: [-1.0, 2.62, 1.8], jit: .01 }, say('SMILE... WAIT...', 0, 5.75, 1.18, '#e01b1b')] });
}

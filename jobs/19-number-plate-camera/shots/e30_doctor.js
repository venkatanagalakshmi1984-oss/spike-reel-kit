// Daaniki doctor chetiraata: the camera tries to read a doctor's note upside down.
import { Wd, camP, room, rx, say, show } from './plate.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 8.9], who: [['engineer', 1.15, 2.7, 'happy smug grin hips hat:none shirt:#ffffff', { z: 1.2, pop: 0.73 }]], items: [{ o: rx(1.8), at: [-.5, 3.3, .8], pop: 0.03, sway: [.05, 6] }, { o: camP(1.3, 'worry'), at: [1.05, 4.75, .8], jit: .01 }, say("DOCTOR'S WRITING", 0, 5.85, 0.73, '#2f7fd0')] });
}

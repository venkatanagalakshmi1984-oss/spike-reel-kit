// Cheekatlo camera ki elaa kanipinchaadu: Baabai is caught; how did it see him in the dark.
import { HOLD, Wd, camFront, room, say, show } from './cctv.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], who: [['babai', -.9, 3.0, [[0, 'shock worried tache HOLD +sweat'], [1.20, 'shock worried open OPEN +sweat']], { z: 1.5, jit: .012 }]], items: [{ o: camFront(1.9, 'smug'), at: [.95, 3.9, .8] }, say('HOW?!', 0, 5.7, 1.15, '#e01b1b')] });
}

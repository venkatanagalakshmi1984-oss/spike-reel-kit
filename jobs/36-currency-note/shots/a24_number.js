// Prati notu meeda oka number: a number on every note.
import { Wd, flat, noteC, ring, say, show } from './note.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.5, 8.3], items: [{ o: noteC(3.3, 'happy', { no: '1234' }), at: [0, 3.15, .5] }, { o: ring(1.1, '#e01b1b'), at: [-.96, 2.62, .9], pop: 1.37, pulse: [.08, 8] }, say('EVERY NOTE: A NUMBER', 0, 5.7, 1.17, '#e01b1b')] });
}

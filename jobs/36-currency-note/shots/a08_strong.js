// Patti notu gattigaa untundi: a cotton note is strong.
import { Wd, flat, noteC, puffB, say, show } from './note.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.5, 8.3], items: [{ o: noteC(3.0, 'smug'), at: [0, 3.0, .5], hop: [.08, 8] }, { o: puffB(.9), at: [-1.3, 4.3, .8], pop: 0.23 }, { o: puffB(.9), at: [1.3, 4.3, .8], pop: 0.38 }, say('COTTON NOTE = STRONG!', 0, 5.7, 1.13, '#1f9d4d')], shake: [1.18] });
}

// Varshamlo tadisina aidu vandala notu: a 500 note soaked in the rain.
import { Wd, drop, h1, noteC, rainD, say, show, yardS } from './note.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => yardS(st, true), cam: [3.0, 9.8, 8.7], items: [{ o: noteC(3.2, 'sad', { c: '#a9cf9c' }), at: [0, 3.0, .5], sway: [.06, 5] }, ...Array.from({ length: 16 }, (_, i) => ({ o: rainD(), at: [-1.8 + h1(i) * 3.6, 6.8, .9], mv: Array.from({ length: 1 }, () => [i * .13, i * .13 + .75, [-1.9 + h1(i) * 3.6, 0, .9], 'lin']) })), { o: drop(.45), at: [-1.1, 1.95, .9], bob: [.1, 6] }, { o: drop(.45), at: [1.1, 1.9, .9], bob: [.1, 7] }, say('SOAKED IN THE RAIN!', 0, 5.75, 0.66, '#2f7fd0')] });
}

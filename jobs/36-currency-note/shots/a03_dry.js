// Kaani aaragaane mallee maamoole: but once dry it is fine again.
import { Wd, lineC, noteC, pegP, say, show, starP, yardS } from './note.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => yardS(st), cam: [3.0, 9.8, 8.6], items: [{ o: lineC(5), at: [0, 4.35, .4] }, { o: noteC(2.9, 'happy'), at: [0, 3.35, .5], sway: [.05, 4] }, { o: pegP(), at: [-.9, 4.1, .8] }, { o: pegP(), at: [.9, 4.1, .8] }, ...[[-1.5, 2.2], [1.5, 2.3]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .8], pop: 1.27 + i * .1, spin: 1.5 })), say('ONCE IT DRIES...', 0, 5.75, 0.49, '#2f7fd0', { hide: 1.21 }), say('FINE AGAIN!', 0, 5.75, 1.25, '#1f9d4d')] });
}

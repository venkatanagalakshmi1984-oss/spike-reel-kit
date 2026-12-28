// Anduke ee merupu chokkaa: that is why it wears this bright shirt.
import { Wd, bbP, flat, say, shades, show, starP } from './bbox.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.4, 8.4], items: [{ o: bbP(3.3, 'happy'), at: [0, 2.7, .5], hop: [.08, 9] }, { o: shades(1.1), at: [-.6, 2.85, 1.0], pop: 0.83 }, ...[[-1.4, 4.3], [1.3, 4.1], [1.45, 1.6]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .9], pop: 0.77 + i * .1, spin: 2 })), say('BRIGHT SHIRT!', 0, 5.6, 0.83, '#ff7a1a')] });
}

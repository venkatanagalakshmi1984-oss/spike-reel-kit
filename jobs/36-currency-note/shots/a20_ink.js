// Konni chotla ink konchem ubbettugaa untundi: in some places the ink is a little raised.
import { Wd, arrow2, bumpP, flat, say, show } from './note.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.4, 8.2], items: [{ o: bumpP(3.6), at: [0, 2.9, .5], pop: 0.23 }, ...[-1.1, 0, 1.1].map((x, i) => ({ o: arrow2(.7, '#e01b1b'), at: [x, 4.4, .8], rot: -Math.PI / 2, pop: 1.73 + i * .1, bob: [.12, 8] })), say('IN SOME PLACES...', 0, 5.65, 0.33, '#2f7fd0', { hide: 1.98 }), say('RAISED INK!', 0, 5.65, 2.03, '#e01b1b')] });
}

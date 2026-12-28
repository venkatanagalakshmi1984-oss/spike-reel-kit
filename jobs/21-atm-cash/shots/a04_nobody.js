// Lopala evaroo leru naayanammaa: nobody is inside, only a cobweb.
import { Wd, flat, mark, pic, rr, say, show, webP } from './cash.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.6, 8.8], items: [{ o: pic(900, 1300, 2.9, g => { rr(g, 40, 30, 820, 1230, 60, '#2f6fb5', '#1c1612', 28); rr(g, 110, 110, 680, 1070, 30, '#26323f', '#1c1612', 20); }), at: [0, 3.2, .3] }, { o: webP(1.3), at: [-.45, 4.35, .6] }, say('NOBODY!', 0, 5.8, 0.55, '#e01b1b'), { o: mark('?', 1.0, '#ffd23c'), at: [.1, 3.0, .8], pop: 0.77, sway: [.2, 7] }] });
}

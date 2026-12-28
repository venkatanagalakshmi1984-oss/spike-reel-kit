// Naayanamma adigindi indulo naako cheera vastundaa: Grandma wants a saree from it.
import { REACH, Wd, clothP, flat, saree, say, show } from './stadium.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [2.9, 9.6, 8.6], who: [['amma', -.75, 3.1, [[0, 'dot up smile THINK hairc:#c9ccd1 shirt:#8f5bd6'], [1.17, 'happy up grin REACH hairc:#c9ccd1 shirt:#8f5bd6']], { z: 1.2 }]], items: [{ o: clothP(1.9, 'worry'), at: [.95, 4.45, .6], jit: .012 }, { o: saree(1.35), at: [.95, 2.85, 1.0], pop: 2.13, sway: [.08, 8] }, say('A SAREE FOR ME?', 0, 5.7, 1.21, '#e01b1b')] });
}

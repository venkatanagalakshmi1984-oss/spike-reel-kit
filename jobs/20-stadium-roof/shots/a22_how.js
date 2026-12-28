// Paiki elaa ekkistaaru: how does it go up so high.
import { Wd, cutP, flat, mark, say, show } from './stadium.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [2.9, 9.8, 8.9], who: [['babai', -.9, 2.9, 'wide up open THINK', { z: 1.2 }]], items: [{ o: cutP(2.2), at: [.7, 4.3, .4] }, { o: mark('?', .9), at: [.75, 2.7, 1.2], pop: 0.47, sway: [.15, 8] }, say('HOW DOES IT GO UP?', 0, 5.8, 0.37, '#2f7fd0')] });
}

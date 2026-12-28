// Kaani nenoo natine: but I am an actress too.
import { Wd, say, show, starP, theatre } from './holmes.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => theatre(st), cam: [2.9, 9.2, 8.0], who: [['irene', 0, 3.4, [[0, 'dot smug smirk hips'], [0.67, 'shades smug grin hips']], { z: 1.0 }]], items: [...[-1.3, 1.3].map((x, i) => ({ o: starP(.6), at: [x, 4.2, 1.0], pop: 1.11 + i * .1, spin: 2 })), say('SO AM I!', 0, 5.45, 0.71, '#e01b1b')], shake: [0.75] });
}

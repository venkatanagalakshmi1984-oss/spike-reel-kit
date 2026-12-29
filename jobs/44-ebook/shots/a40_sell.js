// Edo adugu, ammakam: step seven, selling.
import { Wd, coinR, flat, say, show, stepP } from './ebook.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.3, 8.1], items: [{ o: stepP(7, 2.3, '#1f9d4d'), at: [0, 3.2, .5], pop: 0.21 }, { o: coinR(.8), at: [-1.25, 4.45, .8], pop: 1.07, hop: [.15, 8] }, { o: coinR(.8), at: [1.25, 4.45, .8], pop: 1.17, hop: [.15, 9] }, say('SELLING!', 0, 5.6, 1.11, '#e01b1b')], shake: [1.17] });
}

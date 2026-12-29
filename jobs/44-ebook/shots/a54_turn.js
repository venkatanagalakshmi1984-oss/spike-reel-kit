// Ee page tiragatledenti: why won't this page turn.
import { T, Wd, homeS, phoneE, say, show } from './ebook.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#d9f0e2'), cam: [2.9, 9.4, 8.1], who: [['tata', -.95, 3.0, 'wide angry - OPEN', { z: 1.0, jit: .01 }]], items: [{ o: phoneE(1.5, { t: '', mood: 'worry', n: 13 }), at: [.9, 3.1, .8], jit: .03 }, say('WHY WON\'T IT TURN?!', 0, 5.6, 0.17, '#e01b1b')], shake: [1.02] });
}

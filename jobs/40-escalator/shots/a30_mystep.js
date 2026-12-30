// Nenu ekkina mettu mallee raavaali kadaa: the step I rode must come back, right.
import { REACH, Wd, flat, say, show, thinkS } from './esc.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [2.9, 9.4, 8.2], who: [['tata', -.85, 2.9, 'happy up grin REACH', { z: 1.0 }]], items: [{ o: thinkS(1.7), at: [.9, 4.2, .9], pop: 0.63, bob: [.06, 5] }, say('"MY STEP MUST...', 0, 5.65, 0.37, '#2f7fd0', { hide: 1.23 }), say('...COME BACK, NO?"', 0, 5.65, 1.27, '#e01b1b')], shake: [1.73] });
}

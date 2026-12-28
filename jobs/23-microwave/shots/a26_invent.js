// Aayana kotta vanta machine kanipettaadu: he found a new cooking machine.
import { Wd, flat, micro, pop, say, show } from './micro.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [2.9, 9.6, 8.6], who: [['guy', -1.05, 3.0, 'happy up grin UP shirt:#ffffff hairc:#8b939b', { z: 1.2, bob: .1 }]], items: [{ o: micro(2.3, 'happy', true), at: [.75, 3.0, .5], pop: 0.70, hop: [.06, 9] }, say('NEW COOKING MACHINE!', 0, 5.7, 0.78, '#e01b1b')], shake: [0.80] });
}

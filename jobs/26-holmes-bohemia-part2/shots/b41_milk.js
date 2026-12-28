// Mundu paalu tendi: first go and bring the milk.
import { REACH, Wd, flat, milkP, say, show } from './holmes.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [2.9, 9.2, 8.5], who: [['tatam', -.9, 3.1, 'wide worried - REACH +sweat', { z: 1.0, bob: .12, f: 13 }]], items: [{ o: milkP(1.6, 'happy'), at: [.8, 3.3, .9], pop: 0.15, hop: [.08, 9] }, say('BRING MILK FIRST!', 0, 5.55, 0.17, '#1c1612')] });
}

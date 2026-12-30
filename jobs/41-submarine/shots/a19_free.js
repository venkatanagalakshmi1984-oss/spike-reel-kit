// Chuttoo neelle kadaa, free: water is all around, free.
import { Wd, deepS, drop, say, show, subP } from './sub.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.4, 8.1], items: [{ o: subP(3.2, 'happy'), at: [0, 3.2, .5], bob: [.1, 4] }, { o: drop(.8, 'happy'), at: [-1.3, 4.5, .7], pop: 0.53, bob: [.1, 6] }, { o: drop(.8, 'happy'), at: [1.3, 4.5, .7], pop: 0.63, bob: [.1, 7] }, say('WATER ALL AROUND', 0, 5.65, 0.11, '#2f7fd0', { hide: 1.33 }), say('SO IT IS FREE!', 0, 5.65, 1.37, '#e01b1b')], shake: [1.43] });
}

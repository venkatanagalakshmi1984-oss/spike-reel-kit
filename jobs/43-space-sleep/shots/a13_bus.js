// Maa oori bassu anta time lo bayaluderadu koodaa: our village bus would not even have started in that time.
import { Wd, busP, flat, road, say, show, zzP } from './spc.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['road', false], cam: [2.9, 9.5, 8.3], who: [['tata', -1.25, 2.3, 'dot up flat hips', { z: 1.9 }]], items: [{ o: busP(3.4, 'sleepy'), at: [.25, 2.75, .9], jit: .01 }, { o: zzP(.9), at: [1.0, 4.4, 1.0], pop: 1.33, pulse: [.12, 6] }, say('OUR VILLAGE BUS...', 0, 5.7, 0.33, '#2f7fd0', { hide: 2.43 }), say('HAS NOT EVEN STARTED!', 0, 5.7, 2.51, '#e01b1b')] });
}

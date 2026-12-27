// Fridge lo laddoolu dongilinchaadu: he opens the fridge and grabs laddus.
import { REACH, Wd, dark, fridge2, laddu, say, show } from './cctv.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st, false), cam: [2.9, 9.8, 8.9], who: [['babai', -.62, 3.0, [[0, 'wide up open REACH'], [1.17, 'happy smug grin OPEN']], { z: 1.6 }]], items: [{ o: fridge2(2.6, false), at: [.95, 2.3, .4], hide: 0.17 }, { o: fridge2(2.6, true), at: [.95, 2.3, .4], pop: 0.17 }, ...[0, 1, 2, 3].map(i => ({ o: laddu(.55), at: [.6, 3.5, 1.8], pop: 0.92 + i * .1, mv: [[0.97 + i * .12, 1.27 + i * .12, [-1.48 + (i % 2) * 1.72, 2.12 + Math.floor(i / 2) * .5, 1.8], 'out']] })), say('LADDUS!', 0, 5.7, 1.07, '#ff7a1a')] });
}

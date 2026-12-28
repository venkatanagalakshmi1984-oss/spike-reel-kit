// Pramaadam jarigite dooram nunchi suluvugaa kanipinchaali: after an accident it must be easy to see from far away.
import { REACH, Wd, bbP, flat, meadowS, ring, say, show } from './bbox.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => meadowS(st), cam: [3.0, 9.8, 8.6], who: [['engineer', -1.05, 2.9, [[0, 'dot up flat ONE'], [2.37, 'happy up open REACH']], { z: 1.3 }]], items: [{ o: bbP(.8, 'none'), at: [1.0, 2.55, .2] }, { o: ring(1.3), at: [1.0, 2.5, .5], pop: 1.97, pulse: [.06, 9] }, say('SEEN FROM FAR AWAY', 0, 5.7, 1.31, '#2f7fd0', { hide: 2.32 }), say('EASY TO SEE!', 0, 5.7, 2.39, '#1f9d4d')] });
}

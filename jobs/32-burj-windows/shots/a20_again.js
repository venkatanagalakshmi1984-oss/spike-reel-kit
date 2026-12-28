// Kaani paiki chooste mallee dummu: but look up, dust again.
import { HOLD, Wd, dubS, dustP, say, show, towP } from './burjw.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dubS(st), cam: [2.9, 9.4, 8.4], who: [['engineer', -1.0, 2.9, [[0, 'happy up smile hips'], [1.27, 'shock worried open HOLD +sweat']], { z: 1.2 }]], items: [{ o: towP(1.6, 4.5, 'happy'), at: [.85, 2.8, .4], hide: 1.27 }, { o: towP(1.6, 4.5, 'sad', 1), at: [.85, 2.8, .4], pop: 1.27 }, { o: dustP(1.0, 'smug'), at: [.3, 4.3, .8], pop: 1.42 }, { o: dustP(.9, 'happy'), at: [1.45, 3.3, .8], pop: 1.57 }, say('DUST AGAIN?!', 0, 5.75, 1.37, '#e01b1b', { z: 1.6 })], shake: [1.37] });
}

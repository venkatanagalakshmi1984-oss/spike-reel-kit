// Acham maa amma vaadeve: exactly what Amma uses.
import { Wd, homeS, say, show, soapB, sqzP } from './burjw.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.5], who: [['amma', 0, 3.2, 'happy up grin OPEN', { z: 1.0, bob: .1 }]], items: [{ o: soapB(1.0), at: [-1.15, 1.6, 1.3] }, { o: sqzP(1.0), at: [1.15, 2.4, 1.3], sway: [.15, 7] }, say('JUST LIKE MOM!', 0, 5.6, 0.58, '#1f9d4d')] });
}

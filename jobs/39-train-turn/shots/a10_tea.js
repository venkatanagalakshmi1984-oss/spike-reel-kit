// Tea glassu laagaa: like a tea glass.
import { Wd, glassT, homeS, say, show } from './trn.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.2, 8.2], items: [{ o: glassT(2.0, 'happy'), at: [0, 2.9, .7], pop: 0.06, hop: [.06, 8] }, say('LIKE A TEA GLASS!', 0, 5.55, 0.20, '#e01b1b')] });
}

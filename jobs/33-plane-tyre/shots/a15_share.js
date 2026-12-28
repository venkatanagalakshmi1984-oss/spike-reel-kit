// Annee kalisi baruvu panchukuntaayi: all share the weight together.
import { Wd, flat, loadP, say, show, wheelRow } from './ptyre.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.5, 8.4], items: [{ o: loadP(2.2), at: [0, 4.05, .6], bob: [.05, 9] }, { o: wheelRow(3.8), at: [0, 2.5, .5], hop: [.05, 9] }, say('SHARE THE WEIGHT', 0, 5.7, 0.43, '#1f9d4d', { z: 1.6 })] });
}

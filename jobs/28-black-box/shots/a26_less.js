// Akkada debba takkuva tagile avakaasam undi: there it is less likely to be damaged.
import { Wd, bbP, flat, say, shieldP, show } from './bbox.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.5, 8.4], items: [{ o: shieldP(2.9), at: [0, 2.8, .3], pulse: [.02, 7] }, { o: bbP(2.0, 'calm'), at: [0, 2.7, .7], hop: [.05, 7] }, say('LESS DAMAGE THERE', 0, 5.65, 0.59, '#1f9d4d')] });
}

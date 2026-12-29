// Vandala tannula baruvu: hundreds of tonnes.
import { Wd, flat, say, show, soilP, tbmF } from './metro.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.6, 8.4], items: [{ o: tbmF(2.7, 'smug'), at: [0, 6.8, .5], mv: [[-0.03, 0.52, [0, 3.35, .5], 'in']] }, { o: soilP(2.6), at: [0, 1.9, .3], pop: 0.52 }, say('HUNDREDS OF TONNES!', 0, 5.75, 0.57, '#1c1612')], shake: [0.54, 0.77] });
}

// Maa baabai, ippudu enduku ivvatledu: Baabai asks why they do not give it now.
import { Wd, mallS, medP, say, show } from './esc.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.3, 8.1], who: [['babai', 0, 3.0, [[0, 'dot up smile hips'], [1.10, 'wide angry open OPEN']], { z: 1.0 }]], items: [{ o: medP(.7), at: [1.25, 4.1, .9], pop: 1.10, sway: [.15, 7] }, say('"WHY NOT NOW?!"', 0, 5.6, 1.14, '#e01b1b')], shake: [1.50] });
}

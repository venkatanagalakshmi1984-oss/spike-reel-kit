// Chadivevaallu paaripotaaru: the readers run away.
import { Wd, fieldS, knifeP, say, show } from './ebook.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => fieldS(st), cam: [2.9, 9.4, 8.3], who: [['guy', .2, 2.4, 'shock worried shout UP +sweat', { z: 1.0, mv: [[0.55, 2.80, 3.4]], bob: .14, f: 16 }], ['pinni', 1.0, 2.3, 'shock worried shout UP', { z: .8, mv: [[0.55, 2.60, 4.0]], bob: .14, f: 17 }]], items: [{ o: knifeP(2.2, 'angry'), at: [-1.0, 3.1, .9], mv: [[0.50, 1.80, [-.5, 3.1, .9]]], jit: .02 }, say('READERS RUN AWAY!', 0, 5.65, 0.20, '#e01b1b')], shake: [0.85] });
}

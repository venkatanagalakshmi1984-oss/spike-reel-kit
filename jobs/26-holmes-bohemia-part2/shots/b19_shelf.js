// Irene parigetti godalo rahasya ara terichindi: Irene runs and opens a secret shelf in the wall.
import { REACH, Wd, panelP, photoK, salon, say, show, steam, winP } from './holmes.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = steam(stage.scene, 14, '#e6e2dc', .5);
  return show(stage, dur, { set: st => salon(st), cam: [3.0, 9.8, 8.8], who: [['irene', -1.2, 3.0, [[0, 'wide worried open PUSH'], [1.83, 'wide worried open REACH']], { z: .4, mv: [[0.33, 1.33, .1]], bob: .14, f: 14 }]], items: [{ o: winP(2.0, true), at: [-1.5, 4.1, -3.15] }, { o: photoK(1.3), at: [1.7, 4.5, -3.2] }, { o: panelP(2.15), at: [1.7, 4.6, -3.05], mv: [[2.38, 2.73, [1.7, 7.4, -3.05]]] }, say('SECRET SHELF!', 0, 5.75, 1.91, '#e01b1b')], f: t => S(t, .4, -1.2, .4, 1.4, 2, .8), shake: [2.73] });
}

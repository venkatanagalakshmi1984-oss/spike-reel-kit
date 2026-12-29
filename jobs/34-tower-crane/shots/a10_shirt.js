// Anduke daani onti chuttoo oka inupa chokkaa todugutaaru: so they put an iron shirt around it.
import { Wd, cageP, craneG, say, show, siteS } from './crane.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(5, 3.3, 'happy', .72);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.7, 8.5], who: [['worker', -1.3, 2.2, 'happy up smile UP', { z: 1.2 }]], items: [{ o: C, at: [.25, .0, .4] }, { o: cageP(1.25, 1.9, true), at: [3.4, 2.5, .8], mv: [[0.87, 1.97, [.25, 2.5, .8], 'out']] }, say('AN IRON SHIRT!', 0, 5.75, 2.19, '#e01b1b')], shake: [1.97] });
}

// Tarvaata steel panjaram dimpi: a steel cage is lowered into the mud-filled trench.
import { Wd, cage, ground, say, show, slot } from './park.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const W = slot(1.7, '#9c8260'); scene.add(W); W.userData.fill(0, .4, 4.2);
  return show(stage, dur, { set: 'none', cam: [3.4, 10.2, 9.2], items: [{ o: cage(1.35), at: [0, 7.3, -.6], mv: [[0.40, 1.90, [0, 2.5, -.6]]] }, say('STEEL CAGE', 0, 6.4, 1.00, '#2f7fd0')] });
}

// Ika antaa bhoomi laage balame: from now on it is only the pull of the earth.
import { Wd, bigCar, earthP, flat, handUp, say, show } from './coaster.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#2b2f6b', '#151838'], cam: [3.0, 9.6, 8.4], items: [{ o: earthP(3.2), at: [0, 1.75, .3] }, { o: handUp(.6), at: [-.75, 3.55, .5], bob: [.12, 8] }, { o: handUp(.6), at: [.75, 3.55, .5], bob: [.12, 7] }, { o: bigCar(1.7, [['babai', 'o', 1], ['guy', 'o', 1]]), at: [0, 4.75, .6], mv: [[1.43, 2.13, [0, 4.3, .6]]], jit: .02 }, say('NOW, ONLY GRAVITY', 0, 5.9, 0.43, '#e01b1b', { z: 1.4 })] });
}

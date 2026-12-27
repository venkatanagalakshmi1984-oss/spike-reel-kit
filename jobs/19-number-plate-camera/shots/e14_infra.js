// Chaalaa cameraalu kantiki kanipinchani infrared velugu vestaayi: the camera sends invisible red light at the car.
import { Wd, camP, carBack, highway, radio2, say, show } from './plate.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio2(scene, 6, '#ff3b6b');
  return show(stage, dur, { set: st => highway(st, true), cam: [3.0, 9.8, 9], items: [{ o: camP(1.7, 'smug'), at: [1.0, 4.7, .6] }, { o: carBack(2.0, '#e63946'), at: [-.75, 2.5, .8] }, say('INFRARED LIGHT', 0, 6.0, 2.30, '#e01b1b')], f: t => r(t, t > 0.30 ? 1 : 0, [.5, 4.4, 1.1], [-.7, 2.4, 1.3], .3, 1.2, 1.1) });
}

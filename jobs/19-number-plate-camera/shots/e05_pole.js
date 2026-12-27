// Paina stambham meeda oka camera: the view moves up a pole to a smiling camera.
import { Wd, camP, highway, pole, say, show } from './plate.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => highway(st), cam: [3.1, 10, 9], who: [['mama', -1.2, 2.8, 'shock up open point', { z: 1.5 }]], items: [{ o: pole(5.6), at: [.75, 2.6, .3] }, { o: camP(1.9, 'smug'), at: [-.05, 4.65, .8], pop: 1.47, sway: [.05, 5] }, say('CAMERA!', 0, 6.05, 1.82, '#e01b1b')], shake: [1.52] });
}

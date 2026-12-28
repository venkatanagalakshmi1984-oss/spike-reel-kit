// Aakaasamlo uyyaala: a swing in the sky.
import { Wd, heart, say, show, skyS, swingP } from './burjw.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.5], items: [{ o: swingP(2.7), at: [0, 2.75, .8], sway: [.12, 3.2] }, { o: heart(.6), at: [-1.3, 4.2, .8], pop: 0.23 }, { o: heart(.6), at: [1.3, 4.3, .8], pop: 0.43 }, say('SWING IN THE SKY!', 0, 5.75, 0.77, '#e01b1b', { z: 1.6 })] });
}

// Kalisi photo digaadu: they take a photo together.
import { Wd, camOld, flashP, photoK, say, show, theatre } from './holmes.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => theatre(st), cam: [2.9, 9.6, 8.7], items: [{ o: photoK(3.0), at: [0, 3.25, .5], pop: 0.72, sway: [.03, 6] }, { o: camOld(2.4), at: [0, 2.6, .3], hide: 0.72 }, { o: flashP(4.6), at: [0, 3.4, .9], pop: 0.47, hide: 0.75 }, say('CLICK!', 0, 5.65, 0.47, '#ffd23c')], shake: [0.49] });
}

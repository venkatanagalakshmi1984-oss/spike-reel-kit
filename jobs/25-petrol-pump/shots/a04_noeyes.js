// Pipe ki kallu levu camera ledu: the pipe has no eyes and no camera.
import { Wd, camP2, eyeP, flat, nozP, redX, say, show } from './pump.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.6], items: [{ o: nozP(2.7, 'none'), at: [0, 1.95, .5] }, { o: eyeP(1.6), at: [-.95, 4.1, .6], pop: 0.47 }, { o: redX(1.2), at: [-.95, 4.1, .9], pop: 1.17 }, { o: camP2(1.5), at: [.95, 4.1, .6], pop: 1.73 }, { o: redX(1.2), at: [.95, 4.1, .9], pop: 2.19 }, say('NO EYES', 0, 5.7, 1.19, '#e01b1b', { hide: 1.77 }), say('NO CAMERA', 0, 5.7, 1.81, '#e01b1b')], shake: [2.22] });
}

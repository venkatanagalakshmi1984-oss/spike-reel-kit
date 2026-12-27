// Click: white flash; the eyes are still half open.
import { HOLD, Wd, camP, flashP, highway, say, show } from './plate.js';
export async function build({ dur = 0.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => highway(st), cam: [2.9, 9.2, 8.6], who: [['mama', -.85, 3.0, 'half up open HOLD', { z: 1.2 }]], items: [{ o: camP(1.7, 'smug', true), at: [1.05, 4.1, .8] }, { o: flashP(5), at: [.4, 3.9, 1.6], hide: 0.18 }, say('CLICK!', 0, 5.6, 0.03, '#ffd23c')], shake: [[0.03, .12]] });
}

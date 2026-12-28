// Vachchaadu aarunnara adugula manishi: a six and a half foot man arrives.
import { HOLD, Wd, baker, flat, say, show } from './holmes.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [3.2, 10.2, 9.4], who: [['kingm', .95, 4.6, 'dot none flat hips', { z: .2, mv: [], bob: .09 }], ['holmes', -1.45, 3.1, 'wide up flat', { z: 1.2 }], ['watson', -.45, 2.95, 'shock up open HOLD', { z: 1.5 }]], items: [say('6.5 FEET TALL!', 0, 5.98, 1.05, '#ffd23c')], shake: [[0.17, .07], [0.67, .07]] });
}

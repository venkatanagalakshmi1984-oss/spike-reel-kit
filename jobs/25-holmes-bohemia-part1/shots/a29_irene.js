// Unnattundi Irene bandekki: suddenly Irene rushes out of her house.
import { Wd, london, say, show } from './holmes.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'villa'), cam: [2.9, 9.8, 8.8], who: [['irene', -.6, 3.2, [[0, 'wide up open OPEN'], [1.17, 'wide worried open PUSH']], { z: .8, mv: [[1.07, 1.97, .7]], bob: .14, f: 14 }]], items: [say('SUDDENLY!', 0, 5.6, 0.27, '#e01b1b', { hide: 1.07 }), say('IRENE RUNS OUT!', 0, 5.6, 1.17, '#8338ec')], shake: [0.32] });
}

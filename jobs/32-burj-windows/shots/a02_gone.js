// Maa baabai maayam: Baabai vanishes.
import { REACH, Wd, homeS, puffC, say, show } from './burjw.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.5], who: [['amma', -1.0, 3.0, [[0, 'wide angry open REACH'], [0.80, 'wide up o hips']], { z: 1.1 }], ['babai', .9, 3.0, 'happy up smile wave', { z: 1.1, hide: 0.70 }]], items: [{ o: puffC(1.9), at: [.9, 1.9, 1.4], pop: 0.62, grow: [0.70, 1.20, 1, 1.25] }, say('BABAI IS GONE!', 0, 5.6, 0.70, '#8338ec')], shake: [0.70] });
}

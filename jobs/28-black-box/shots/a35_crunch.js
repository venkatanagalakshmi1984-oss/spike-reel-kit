// Karakara aahaa enta baagunnaayo: crunch crunch, how tasty.
import { Wd, boom, flat, recP, say, show } from './bbox.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.4, 8.3], items: [{ o: recP(2.9, 'happy'), at: [0, 2.5, .5], jit: .02 }, { o: boom('CRUNCH', 2.0), at: [-.8, 4.3, 1.0], pop: 0.09, hide: 1.37 }, say('SO TASTY!', 0, 5.7, 1.57, '#ffd23c')], shake: [0.12, 0.47, 1.57] });
}

// Double charge: double charge.
import { Wd, flat, plateW, say, show } from './canal.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [2.9, 9.4, 8.2], who: [['babai', 0, 2.6, 'shock worried open BELLY +sweat', { z: .8, y: 1.5, bob: .02, jit: .02 }]], items: [{ o: plateW(2.0), at: [0, 1.35, 1.0] }, say('DOUBLE CHARGE!', 0, 5.6, 0.13, '#e01b1b')], shake: [0.22, 0.57] });
}

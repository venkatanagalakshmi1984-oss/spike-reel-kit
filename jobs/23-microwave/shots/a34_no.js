// Vaddu taatayyaa: no, Taatayya.
import { HOLD, TATA, Wd, flat, say, show } from './micro.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [2.9, 9.4, 8.4], who: [['pinni', -.75, 2.8, 'wide angry shout PUSH shirt:#ffb703', { z: 1.2 }], ['tata', 1.0, 2.9, 'shock up - HOLD', { z: 1.0 }]], items: [say('NO, TATA!', 0, 5.6, 0.06, '#e01b1b')], shake: [0.10] });
}

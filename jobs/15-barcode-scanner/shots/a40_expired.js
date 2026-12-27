// Mee expiry date eppudo ayipoyindi: a stamp lands: expired long ago.
import { HOLD, Wd, flat, say, show, stamp } from './barcode.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [2.9, 9.4, 8.5], who: [['tatab', 0, 3.3, [[0, 'dot up - hips'], [1.52, 'shock worried - HOLD +sweat']], { z: 1.0 }]], items: [{ o: stamp('EXPIRED', 2.9), at: [0, 2.0, 1.5], pop: 1.52, rot: -.14 }, say('EXPIRY DATE?', 0, 5.65, 0.17, '#ffd23c', { hide: 1.47 }), say('LONG AGO!', 0, 5.65, 1.57, '#1c1612')], shake: [[1.57, .1]] });
}

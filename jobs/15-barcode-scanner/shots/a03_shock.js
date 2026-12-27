// Amma shock, nenu beram aadane ledu: Amma is shocked; she had no time to bargain.
import { HOLD, Wd, say, shop, show, till } from './barcode.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st), cam: [2.9, 9.7, 8.8], who: [['amma', -.95, 3.1, [[0, 'shock up open HOLD +sweat'], [1.23, 'wide angry shout PUSH']], { z: 1.3 }]], items: [{ o: till(2.2, 'Rs 20', 'worry'), at: [1.0, 2.5, .5], jit: .012 }, say('SHOCK!', 0, 5.7, 0.13, '#e01b1b', { hide: 1.23 }), say('NO BARGAINING?!', 0, 5.7, 1.33, '#ffd23c')], shake: [0.13] });
}

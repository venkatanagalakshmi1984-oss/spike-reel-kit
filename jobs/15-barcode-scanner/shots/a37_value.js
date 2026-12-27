// Naa viluva ento cheppu: tell me what I am worth.
import { Wd, say, shop, show, till } from './barcode.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st), cam: [2.9, 9.4, 8.5], who: [['tatab', -.8, 3.2, 'happy up - OPEN', { z: 1.3, bob: .08 }]], items: [{ o: till(2.0, 'Rs ???', 'worry'), at: [1.05, 2.5, .4] }, say('MY PRICE?', 0, 5.65, 0.17, '#8338ec')] });
}

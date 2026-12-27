// Maamoolu barcode lo dhara undadu: the price tag is crossed out on the barcode.
import { Wd, bigCode, cross, flat, priceTag, say, show } from './barcode.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.0, 9.6, 8.7], items: [{ o: bigCode(3.0), at: [0, 2.95, .3] }, { o: priceTag('PRICE', 2.7), at: [0, 4.05, 1.0], pop: 1.12, sway: [.06, 7] }, { o: cross(1.15), at: [.2, 4.05, 1.3], pop: 1.42 }, say('NO PRICE INSIDE', 0, 5.8, 1.47, '#e01b1b')], shake: [1.47] });
}

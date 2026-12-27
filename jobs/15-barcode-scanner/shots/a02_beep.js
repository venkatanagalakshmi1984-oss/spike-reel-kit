// Beep! Machine dhara cheppesindi: the machine beeps and shows the price.
import { Wd, boom, say, shop, show, till } from './barcode.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st), cam: [3.0, 9.4, 8.5], items: [{ o: till(3.3, 'Rs 20', 'shout'), at: [0, 2.95, .4], hop: [.07, 9] }, { o: boom('BEEP!', 1.45), at: [-.9, 5.5, 1.4], pop: 0.09, hide: 2.13 }, say('PRICE!', .9, 5.6, 0.83, '#e01b1b', { w: 1.6 })], shake: [0.11] });
}

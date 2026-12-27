// Beep raaledu: silence; the machine stays quiet.
import { Wd, say, shop, show, till } from './barcode.js';
export async function build({ dur = 1.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st), cam: [3.0, 9.2, 8.5], items: [{ o: till(3.2, '. . .', 'sleepy'), at: [0, 2.9, .4] }, say('NO BEEP!', 0, 5.6, 0.22, '#4a4f57')] });
}

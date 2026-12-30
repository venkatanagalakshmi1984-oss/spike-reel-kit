// Aa daari evaru maarustaaru, driver kaadu: who changes the way, not the driver.
import { WHO, Wd, cabS, cardQ, redX, say, show } from './trn.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => cabS(st), cam: [2.9, 9.4, 8.3], who: [['engineer', 0, 2.9, [[0, 'happy up grin OPEN'], [2.17, 'shock up smile hips']], { z: 1.1 }]], items: [{ o: cardQ('?', .9), at: [1.1, 4.2, .9], pop: 0.87, hide: 2.17, sway: [.2, 6] }, { o: redX(1.3), at: [1.05, 3.4, 1.5], pop: 2.67 }, say('WHO CHANGES IT?', 0, 5.65, 0.37, '#2f7fd0', { hide: 2.15 }), say('NOT THE DRIVER!', 0, 5.65, 2.19, '#e01b1b')], shake: [2.72] });
}

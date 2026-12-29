// Type cheyadam kashtamaa: is typing hard.
import { Wd, homeS, keysP, say, show } from './ebook.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.3], who: [['tata', -.95, 2.9, 'shock worried - ONE +sweat', { z: 1.0 }]], items: [{ o: keysP(1.9), at: [.85, 2.85, .8], jit: .015 }, say('TYPING IS HARD?', 0, 5.6, 0.33, '#e01b1b')] });
}

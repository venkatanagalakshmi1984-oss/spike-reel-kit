// Manam geeste ala vachi cheripestundi: when we draw, a wave comes and wipes it.
import { Wd, beachS, sandLine, say, show, waveGuy } from './barcode.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => beachS(st), cam: [2.8, 9.8, 8.9], who: [['pinni', -1.0, 2.9, [[0, 'happy up grin PUSH'], [1.53, 'shock worried open UP +sweat']], { z: .9 }]], items: [...[0, 1, 2].map(i => ({ o: sandLine(1.6), at: [.75, 1.0 - i * .3, 1.2], hide: 1.88 })), { o: waveGuy(3.6, 'evil'), at: [4.6, 1.9, 1.7], mv: [[1.13, 1.93, [.95, 1.9, 1.7], 'out']], bob: [.08, 8] }, say('OUR LINES', 0, 5.55, 0.33, '#2f7fd0', { hide: 1.68 }), say('ALL GONE!', 0, 5.55, 1.73, '#e01b1b')], shake: [1.83] });
}

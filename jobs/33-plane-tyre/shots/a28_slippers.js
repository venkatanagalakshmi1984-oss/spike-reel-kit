// Maa taatayya cheppulu koodaa ante kuttinchi kuttinchi: Taatayya's slippers are the same, stitched and stitched again.
import { Wd, homeS, needP, say, show, slipP } from './ptyre.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['tata', -1.1, 2.9, 'happy smug - ONE', { z: .9 }]], items: [{ o: slipP(2.1, 2), at: [.75, 3.0, .6], hide: 1.99 }, { o: slipP(2.1, 7), at: [.75, 3.0, .6], pop: 1.99, hide: 2.81 }, { o: slipP(2.1, 16), at: [.75, 3.0, .6], pop: 2.81 }, { o: needP(1.0), at: [1.0, 4.35, .9], pop: 1.83, bob: [.14, 14] }, say('GRANDPA\'S SLIPPERS', 0, 5.65, 0.83, '#2f7fd0', { hide: 1.93 }), say('STITCH, STITCH!', 0, 5.65, 1.99, '#e01b1b')] });
}

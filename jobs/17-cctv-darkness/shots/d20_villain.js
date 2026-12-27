// Baabai maatram villain: Baabai with a hat and an evil laugh.
import { Wd, film, flat, laddu, nv, say, shades, show } from './cctv.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => nv(st), cam: [2.9, 8.7, 8.4], who: [['babai', 0, 3.3, 'shades angry shout OPEN shirt:#2a2f2d hat:flat:#1a1d1c', { z: 1.2, bob: .06 }]], items: [{ o: film(3.3), at: [0, 3.2, 1.9], jit: .015 }, { o: laddu(.55, true), at: [-.96, 2.24, 1.7] }, { o: laddu(.55, true), at: [.96, 2.24, 1.7] }, say('VILLAIN!', 0, 5.35, 0.90, '#e01b1b', { z: 2.1, w: 2.6 })], shake: [[0.90, .1]] });
}

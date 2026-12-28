// Inapa vellato raallani kukkutundi: and packs the stones with iron fingers.
import { Wd, flat, say, show, sleeperP, stoneS, tineP } from './rail.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [3.0, 9.6, 8.5], items: [{ o: sleeperP(1.7, 'happy'), at: [0, 3.35, .6] }, { o: tineP(.9, 2.6), at: [-1.25, 4.6, .5], mv: [[0.23, 0.63, [-1.25, 3.0, .5], 'in']], jit: .025 }, { o: tineP(.9, 2.6), at: [1.25, 4.6, .5], mv: [[0.23, 0.63, [1.25, 3.0, .5], 'in']], jit: .025 }, ...Array.from({ length: 14 }, (_, i) => ({ o: stoneS(.8, i + 2), at: [-1.7 + (i % 7) * .57, 2.05 - Math.floor(i / 7) * .55, .7 + (i > 6 ? .1 : 0)], hop: [.06, 14 + i] })), say('IRON FINGERS', 0, 5.8, 0.23, '#e01b1b', { z: 1.6, hide: 1.43 }), say('PACK, PACK!', 0, 5.8, 1.47, '#1c1612', { z: 1.6 })], shake: [0.63, 1.48, 1.83] });
}

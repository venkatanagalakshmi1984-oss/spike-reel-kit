// donga Raju ne pilichi: he points at the thief, who is caught with the sack.
import { Wd, cir, man, move, orchard, pic, poly, sack, shades, show } from './people.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s), items: [{ o: man('boss', 2.6, 'angry hips/out', { shades: true }), at: [-1.0, 0, .2] }, { o: man('raju', 2.35, 'shock out/side - sack'), at: [.9, 0, .6], mood: [[0.67, 'worry shrug/side - sack']], jit: .015 }, { o: pic(200, 460, .5, g => { poly(g, [[60, 20], [140, 20], [124, 300], [76, 300]], '#e01b1b', 16); cir(g, 100, 384, 44, '#e01b1b', 16); }), at: [.95, 4.75, 1], pop: 0.21 }], shake: [[0.21, .06]], f: move(stage, dur, [-.4, 2.9, 8.9], [.2, 2.9, 8.3], [0, 2.85, 0], [.1, 2.8, 0]) });
}

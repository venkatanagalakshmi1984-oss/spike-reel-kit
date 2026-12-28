// donga kothine pilichi: he points at the thief monkey, who is caught with the sack.
import { Wd, cir, jungle, lion, mask, monkey, move, pic, poly, sack, show } from './sheru.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s), items: [{ o: lion(2.6, 'angry hips/out', { shades: true }), at: [-1.0, 0, .2] }, { o: monkey(2.1, 'shock out/side - sack', { mask: true }), at: [.95, 0, .7], mood: [[0.53, 'worry shrug/side - sack']], jit: .02 }, { o: pic(200, 460, .5, g => { poly(g, [[60, 20], [140, 20], [124, 300], [76, 300]], '#e01b1b', 16); cir(g, 100, 384, 44, '#e01b1b', 16); }), at: [.95, 4.4, 1], pop: 0.18 }], shake: [[0.18, .06]], f: move(stage, dur, [-.4, 2.8, 8.8], [.3, 2.8, 8.2], [0, 2.75, 0], [.15, 2.7, 0]) });
}

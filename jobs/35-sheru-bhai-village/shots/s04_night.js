// rojoo raathri: at night the masked thief tiptoes under a mango tree with a sack.
import { Wd, man, mask, move, orchard, sack, show } from './people.js';
export async function build({ dur = 1.0333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { night: true, tree: [1.1, -2.6] }), items: [{ o: man('raju', 2.5, 'sly out/side - sack', { mask: true }), at: [-1.5, 0, .8], mv: [[0.17, 1.17, [-.4, 0, .8], 'lin']], hop: [.12, 11], sway: [.04, 11] }], f: move(stage, dur, [-.4, 2.6, 8.8], [.1, 2.9, 8.3], [-.1, 2.8, 0], [.05, 2.8, 0]) });
}

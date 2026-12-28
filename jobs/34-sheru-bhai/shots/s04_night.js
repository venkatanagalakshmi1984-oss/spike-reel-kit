// rojoo raathri: at night the masked monkey tiptoes under the mango tree with a sack.
import { Wd, jungle, mask, monkey, move, sack, show } from './sheru.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { night: true, tree: [.9, -2.6] }), items: [{ o: monkey(2.2, 'sly out/side - sack', { mask: true }), at: [-1.7, 0, .8], mv: [[0.17, 1.27, [-.35, 0, .8], 'lin']], hop: [.13, 11], sway: [.05, 11] }], f: move(stage, dur, [-.4, 2.6, 8.8], [.2, 2.9, 8.2], [-.1, 2.8, 0], [.1, 2.8, 0]) });
}

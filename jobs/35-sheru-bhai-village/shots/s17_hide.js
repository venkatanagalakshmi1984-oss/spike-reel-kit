// donga daakkuntaadu: only the thief's scared eyes show above a bush.
import { Wd, bush, man, mask, move, orchard, show } from './people.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { night: true }), items: [{ o: man('raju', 2.9, 'normal down/down', { mask: true }), at: [0, 0, .2], mood: [[0.21, 'shock down/down'], [0.67, 'worry down/down']], mv: [[0.21, 0.57, [0, -.62, .2], 'in']], jit: .015 }, { o: bush(3.9), at: [0, 1.24, .9], sway: [.012, 14] }], f: move(stage, dur, [0, 2.8, 8.2], [0, 2.7, 7.1], [0, 2.75, 0], [0, 2.6, 0]) });
}

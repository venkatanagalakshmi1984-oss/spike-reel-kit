// donga daakkuntaadu: only the thief's scared eyes show above a bush.
import { Wd, bush, jungle, mask, monkey, move, show } from './sheru.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { night: true }), items: [{ o: monkey(2.7, 'normal down/down', { mask: true }), at: [0, .1, .2], mood: [[0.18, 'shock down/down'], [0.78, 'worry down/down']], mv: [[0.18, 0.58, [0, -.42, .2], 'in']], jit: .015 }, { o: bush(3.9), at: [0, 1.24, .9], sway: [.012, 14] }], f: move(stage, dur, [0, 2.8, 8.2], [0, 2.6, 7.0], [0, 2.7, 0], [0, 2.5, 0]) });
}

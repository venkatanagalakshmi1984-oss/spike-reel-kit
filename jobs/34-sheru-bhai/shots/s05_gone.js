// maamidipallu maayam: next morning the baskets are suddenly empty; the boss is shocked.
import { Wd, basket, jungle, lion, move, show } from './sheru.js';
export async function build({ dur = 1.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { store: [0, -3.8] }), items: [{ o: lion(2.4, 'calm down/down'), at: [0, 0, -.2], mood: [[0.65, 'shock up/up']] }, { o: basket(1.75, true), at: [-1.05, 0, 1.2], hide: 0.65 }, { o: basket(1.75, true), at: [1.05, 0, 1.2], hide: 0.65 }, { o: basket(1.75, false), at: [-1.05, 0, 1.2], pop: 0.65 }, { o: basket(1.75, false), at: [1.05, 0, 1.2], pop: 0.65 }], shake: [[0.65, .06]], f: move(stage, dur, [0, 2.9, 9.0], [0, 2.8, 7.8], [0, 2.55, 0]) });
}

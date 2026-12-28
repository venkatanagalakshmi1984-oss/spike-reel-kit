// pallu maayam: next morning the baskets are suddenly empty; the boss is shocked.
import { Wd, basket, man, move, orchard, show } from './people.js';
export async function build({ dur = 0.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { store: [0, -3.8] }), items: [{ o: man('boss', 2.5, 'normal down/down'), at: [0, 0, -.2], mood: [[0.37, 'shock up/up']] }, { o: basket(1.6, true), at: [-1.1, 0, 1.2], hide: 0.37 }, { o: basket(1.6, true), at: [1.1, 0, 1.2], hide: 0.37 }, { o: basket(1.6, false), at: [-1.1, 0, 1.2], pop: 0.37 }, { o: basket(1.6, false), at: [1.1, 0, 1.2], pop: 0.37 }], shake: [[0.37, .06]], f: move(stage, dur, [0, 2.9, 8.8], [0, 2.8, 8.1], [0, 2.65, 0]) });
}

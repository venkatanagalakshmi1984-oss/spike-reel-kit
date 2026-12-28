// vaade kaapalaa kaasthaadu: the monkey chief patrols the store; the baskets are full.
import { Wd, basket, chief, jungle, lock, move, show } from './sheru.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { store: [0, -3.4] }), items: [{ o: chief(2.35, 'stern down/side - stick'), at: [-1.9, 0, .6], mv: [[0.05, 1.40, [.9, 0, .6], 'lin']], hop: [.12, 11], sway: [.04, 11] }, { o: basket(1.45, true), at: [-1.3, 0, -.9] }, { o: basket(1.45, true), at: [1.4, 0, -.9] }, { o: lock(.85), at: [0, 1.75, -2.2] }], f: move(stage, dur, [-.5, 2.7, 9.2], [.4, 2.7, 8.2], [0, 2.75, 0], [.2, 2.65, 0]) });
}

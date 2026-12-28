// vaade kaapalaa kaasthaadu: Raju patrols the store; the baskets are full.
import { Wd, basket, chief, lock, man, move, orchard, show } from './people.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { store: [0, -3.4] }), items: [{ o: man('chief', 2.55, 'stern down/side - stick'), at: [-1.8, 0, .6], mv: [[0.05, 1.33, [.9, 0, .6], 'lin']], hop: [.1, 11], sway: [.03, 11] }, { o: basket(1.45, true), at: [-1.4, 0, -.9] }, { o: basket(1.45, true), at: [1.4, 0, -.9] }, { o: lock(.85), at: [0, 1.75, -2.2] }], f: move(stage, dur, [-.4, 2.8, 9.2], [.3, 2.8, 8.5], [0, 2.8, 0], [.15, 2.75, 0]) });
}

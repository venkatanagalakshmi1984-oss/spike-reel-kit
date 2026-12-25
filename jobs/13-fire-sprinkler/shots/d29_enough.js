// Chaalaa mantalaki okati rendu chaalu: one or two heads are enough; the fire surrenders.
import { Wd, flame, flat, head, say, show } from './sprink.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffd0', '#6cc46a'], cam: [3.1, 9.8, 9], items: [{ o: head(1.4, { broken: true }), at: [-1.0, 5.4, .3], pop: 1.17 }, { o: head(1.4, { broken: true }), at: [1.0, 5.4, .3], pop: 1.37 }, { o: flame(1.4, 'sad'), at: [0, 2.35, .6], jit: .03 }, say('1 OR 2 = ENOUGH', 0, 5.9, 1.67, '#1f9d4d')] });
}

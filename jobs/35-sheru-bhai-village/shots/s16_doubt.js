// Anumaanisthe: the boss searches at night with a torch and an angry face.
import { Wd, beam, man, move, orchard, show } from './people.js';
export async function build({ dur = 0.9 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s, { night: true }), items: [{ o: man('boss', 2.8, 'angry hips/reach - torch'), at: [-.85, 0, .4] }, { o: beam(3.4), at: [2.14, 2.2, .5], pulse: [.03, 14] }], f: move(stage, dur, [-.4, 3.0, 8.7], [.15, 3.0, 8.2], [0, 2.9, 0], [.05, 2.9, 0]) });
}

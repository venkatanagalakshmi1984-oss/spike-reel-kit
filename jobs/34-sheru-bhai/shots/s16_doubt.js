// Anumaanisthe: the boss searches at night with a torch and an angry face.
import { Wd, beam, jungle, lion, move, show } from './sheru.js';
export async function build({ dur = 1.0333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s, { night: true }), items: [{ o: lion(2.7, 'angry hips/reach - torch'), at: [-.85, 0, .4] }, { o: beam(3.4), at: [2.1, 2.12, .5], pulse: [.03, 14] }], f: move(stage, dur, [-.4, 3.0, 8.4], [.3, 3.0, 7.7], [0, 2.9, 0], [.25, 2.9, 0]) });
}

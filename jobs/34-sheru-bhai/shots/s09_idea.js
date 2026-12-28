// Anduke Bhai: the boss thinks; a light bulb appears.
import { Wd, bulb2, jungle, lion, move, show } from './sheru.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s), items: [{ o: lion(3.0, 'normal hips/chin'), at: [-.1, 0, .3], mood: [[0.75, 'smug hips/up']] }, { o: bulb2(1.15), at: [1.1, 5.05, .8], pop: 0.72, sway: [.1, 9] }], f: move(stage, dur, [-.5, 3.1, 8.7], [.1, 3.3, 8.0], [0, 3.05, 0], [.05, 3.25, 0]) });
}

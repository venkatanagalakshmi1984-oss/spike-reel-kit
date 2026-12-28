// Anduke Bhai: the boss thinks; a light bulb appears.
import { Wd, bulb2, man, move, orchard, show } from './people.js';
export async function build({ dur = 1.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s), items: [{ o: man('boss', 3.1, 'normal hips/chin'), at: [-.1, 0, .3], mood: [[0.67, 'smug hips/up']] }, { o: bulb2(1.15), at: [1.15, 5.0, .8], pop: 0.65, sway: [.1, 9] }], f: move(stage, dur, [-.4, 3.1, 8.8], [.1, 3.2, 8.2], [0, 3.1, 0], [.05, 3.2, 0]) });
}

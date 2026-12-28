// Deyyam kaadu: no ghost.
import { Wd, flat, ghost, line, pic, pop, say, show } from './micro.js';
export async function build({ dur = 0.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.2, 8.3], items: [{ o: ghost(2.2), at: [0, 3.0, .4] }, { o: pic(400, 400, 2.3, g => { for (const [k, c] of [[90, '#fff'], [56, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [0, 3.05, 1.0], pop: 0.40 }, say('NO!', 0, 5.4, 0.40, '#1c1612')], shake: [0.40] });
}

// Rajbhavan governor kaadu: not the governor of the state.
import { Wd, flat, line, pic, raj, say, show } from './lift.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.6, 8.6], items: [{ o: raj(3.5), at: [0, 3.0, .3] }, { o: pic(400, 400, 1.9, g => { for (const [k, c] of [[100, '#fff'], [62, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [0, 3.1, 1.0], pop: 1.18 }, say('NOT THAT ONE!', 0, 5.6, 1.21, '#e01b1b')], shake: [1.21] });
}

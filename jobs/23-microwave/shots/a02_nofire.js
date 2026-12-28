// Nippu ledu manta ledu: no fire, no flame.
import { Wd, flame, flat, line, pic, pop, say, show } from './micro.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.6, 8.6], items: [{ o: flame(2.2, 'sad'), at: [0, 3.2, .4] }, { o: pic(400, 400, 2.2, g => { for (const [k, c] of [[90, '#fff'], [56, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [0, 3.2, 1.0], pop: 0.79 }, say('NO FIRE!', 0, 5.7, 0.15, '#1c1612')], shake: [0.82] });
}

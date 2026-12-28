// Kaani andulo lead lene ledu: but there is no lead in it.
import { Wd, flat, line, pbP, pic, say, show } from './pencil.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.6, 8.6], items: [{ o: pbP(2.5, 'sad'), at: [0, 3.1, .4] }, { o: pic(400, 400, 2.6, g => { for (const [k, c] of [[80, '#fff'], [50, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [0, 3.1, 1.0], pop: 1.56 }, say('NO LEAD INSIDE!', 0, 5.7, 1.56, '#1c1612')], shake: [1.60] });
}

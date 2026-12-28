// Lopali ring arustundi nannu laagakandi baaboo: the inner ring screams.
import { T, Wd, flat, roofTop, say, show } from './stadium.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.1, 9.2, 8.2], items: [{ o: roofTop(4.6, 'oic', 'worry'), at: [0, 3.2, .3], jit: .018, mood: [[0, 'worry'], [0.50, 'shout'], [2.40, 'sad']] }, say('DON\'T PULL ME!', 0, 5.7, 1.42, '#ffffff')], shake: [[1.40, .05], [1.90, .05]] });
}

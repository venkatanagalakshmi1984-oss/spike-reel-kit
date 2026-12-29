// Edee ledu: none.
import { Wd, flat, mobC, redX, say, show } from './crane.js';
export async function build({ dur = 1.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd23c', '#ff7a1a'], cam: [3.0, 9.6, 8.6], items: [{ o: mobC(3.2, 'worry'), at: [0, 2.9, .5] }, { o: redX(2.2), at: [0, 2.9, 1.0], pop: 0.15 }, say('NO ONE!', 0, 5.7, 0.15, '#e01b1b')], shake: [0.20] });
}

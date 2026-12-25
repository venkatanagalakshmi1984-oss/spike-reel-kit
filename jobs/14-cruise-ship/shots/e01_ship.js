// Maa taatayya modatisaari cruise ship choosaadu: Taatayya looks up at a gigantic white ship.
import { Wd, liner, say, sea, show } from './cruise.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'sea', cam: [3.2, 10.4, 9.4], who: [['tata', -1.2, 2.2, [[0, 'happy up - hips'], [1.40, 'wide up - UP']], { z: 2.2 }]], items: [{ o: liner(5.4, 'happy'), at: [3.2, 3.2, -.5], mv: [[0, dur, [.5, 3.2, -.5], 'out']], bob: [.05, 3] }, say('CRUISE SHIP', 0, 6.4, 1.45, '#ffd23c')] });
}

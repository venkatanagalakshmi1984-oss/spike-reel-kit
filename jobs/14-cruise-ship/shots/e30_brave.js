// Idantaa vinna taatayya dhairyangaa ship ekkaadu: Taatayya throws off his jackets and walks on board.
import { Wd, jacket, liner, say, sea, show } from './cruise.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'sea', cam: [3.0, 10, 9.2], who: [['tata', -1.6, 2.7, 'happy smug - ONE', { z: 1.7, mv: [[1.70, dur, .2]], bob: .12, f: 12 }]], items: [{ o: liner(4.8, 'happy'), at: [1.0, 3.6, -.8], bob: [.05, 3] }, { o: jacket(.9), at: [-1.5, 1.8, 1.9], mv: [[0.80, 1.60, [-2.8, 5.0, 1.9], 'out']], spin: 4 }, { o: jacket(.9), at: [-1.4, 1.8, 1.8], mv: [[1.10, 1.90, [2.6, 5.4, 1.8], 'out']], spin: -4 }, say('BRAVE!', 0, 6.0, 1.75, '#ffd23c')] });
}

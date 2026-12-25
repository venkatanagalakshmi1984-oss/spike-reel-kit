// Maa taatayya modatisaari shopping mall ki vellaadu: Taatayya walks up to the shining mall doors.
import { Wd, mall, say, show } from './doors.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage);
  return show(stage, dur, { set: 'none', cam: [3.2, 11, 10], who: [['tata', -2.4, 2.9, 'happy up - ONE', { mv: [[0, 2.10, -.35]], bob: .1, f: 12, z: 1.8 }]], items: [say('FIRST TIME!', 0, 6.9, 0.90, '#ffd23c', { z: 1 })] });
}

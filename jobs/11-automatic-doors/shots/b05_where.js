// Adi ekkada undi annaadu: Taatayya looks for it under his own towel and behind himself.
import { Wd, flat, mall, say, show } from './doors.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); d.userData.open(1);
  return show(stage, dur, { set: 'none', cam: [2.9, 9.4, 8.8], who: [['tata', 0, 3.0, [[0, 'half flat - THINK'], [0.83, 'wide up - shrug'], [1.50, 'wide worried - hips']], { z: 1.7, mv: [[0.80, 1.20, -.5], [1.30, 1.70, .5]] }]], items: [say('WHERE?', 0, 5.4, 0.85, '#ffd23c')] });
}

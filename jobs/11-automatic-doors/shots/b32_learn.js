// Idantaa nerchukunna taatayya intiki vachi: proud Taatayya walks home like a professor.
import { Wd, say, show, yard } from './doors.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.8, 9.2], who: [['tata', -2.0, 3.0, 'smug smug - ONE', { mv: [[0, dur, .8]], bob: .12, f: 12 }]], items: [say('SENSOR EXPERT', 0, 5.5, 1.07, '#1f9d4d')] });
}

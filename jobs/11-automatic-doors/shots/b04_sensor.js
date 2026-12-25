// Dayyam kaadu taataa, sensor: the guy points to the small box above the door.
import { HOLD, Wd, guard, mall, say, show } from './doors.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); d.userData.open(1);
  return show(stage, dur, { set: 'none', cam: [3.1, 9.8, 9], who: [['tata', -1.1, 3.0, 'wide worried - HOLD', { z: 1.7 }], ['guy', 1.0, 3.2, 'happy up grin UP', { z: 1.7 }]], items: [{ o: guard(1.3, 'happy'), at: [0, 5.0, .7], pulse: [.05, 8] }, say('SENSOR', 0, 6.2, 1.12, '#1f9d4d')] });
}

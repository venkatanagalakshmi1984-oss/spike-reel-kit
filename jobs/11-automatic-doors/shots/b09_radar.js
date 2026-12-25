// Chaalaa doorlalo aa dabbaa nunchi kanipinchani radar tarangaalu vastaayi: wave arcs pour out of the box.
import { Wd, guard, mall, radio, say, show } from './doors.js';
export async function build({ dur = 4.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); const w = radio(scene, 6);
  return show(stage, dur, { set: 'none', cam: [3.4, 10, 9], items: [{ o: guard(1.7, 'happy'), at: [0, 5.2, .7] }, say('RADAR WAVES', 0, 6.4, 2.75, '#e01b1b'), say('INVISIBLE', 0, 3.2, 2.15, '#ffffff', { z: 1.9 })], f: t => w(t, t > 0.95 ? 1 : 0, [0, 4.7, 1.2], [0, 1.6, 1.8], .6, 3.6, .7) });
}

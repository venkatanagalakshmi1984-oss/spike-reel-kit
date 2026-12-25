// Kantiki kanipinchani velugu to kaapalaa kaastaadu: red light lines guard the open doorway.
import { Wd, beams, cross, eyes, guard, mall, say, show } from './doors.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); d.userData.open(1); const b = beams(scene, -1.6, 1.6, 1.2, 4.2, 8, .5);
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 9], items: [{ o: guard(1.6, 'smug', '#b3202c'), at: [0, 5.1, .7] }, { o: eyes(1.4), at: [-.9, 3.0, 1.5], pop: 0.03, hide: 1.03 }, { o: cross(1.2), at: [-.9, 3.0, 1.8], pop: 0.49, hide: 1.03 }, say('INVISIBLE LIGHT', 0, 6.35, 1.09, '#e01b1b')], f: t => b(t, t > 1.03 ? 1 : .15) });
}

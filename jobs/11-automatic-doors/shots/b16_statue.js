// Door madhyalo bommalaa nilabadite: a man freezes like a statue between the doors.
import { Wd, flat, mall, pic, rr, say, show, txt } from './doors.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); d.userData.open(1); const st = pic(500, 200, 1.5, g => { rr(g, 20, 20, 460, 160, 12, '#aab2b8', '#1c1612', 16); txt(g, 'STATUE', 250, 104, 84, '#1c1612'); });
  return show(stage, dur, { set: 'none', cam: [2.9, 9.6, 8.8], who: [['guy', 0, 2.9, [[0, 'dot up smile wave'], [0.67, 'dot flat flat ONE shirt:#b9c0c6 hairc:#8b939b']], { z: 1.3, y: .55, bob: 0 }]], items: [{ o: st, at: [0, .55, 1.6], pop: 0.67 }, say('NOT MOVING', 0, 5.5, 1.12)] });
}

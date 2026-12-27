// Baabai rendu chetullo naalugu laddoolu: the grey night video shows Baabai with four laddus.
import { Wd, hud, laddu, nv, say, show } from './cctv.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => nv(st), cam: [3.0, 9.6, 8.8], who: [['babai', 0, 3.2, [[0, 'happy smug grin OPEN shirt:#8a918e'], [1.70, 'shock up open OPEN shirt:#8a918e']], { z: 1.3 }]], items: [...[[-.94, 2.2], [.94, 2.2], [-.94, 2.7], [.94, 2.7]].map(([x, y], i) => ({ o: laddu(.55, true), at: [x, y, 1.6], pop: 0.65 + i * .15 })), { o: hud('02:13 AM', 3.05), at: [0, 3.45, 2] }, say('4 LADDUS!', 0, 4.3, 2.15, '#e01b1b', { z: 2.1, w: 2.3 })], shake: [2.15] });
}

// Camera choodagaladu: the camera sees the whole room.
import { Wd, camFront, hud, nv, say, show } from './cctv.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => nv(st), cam: [3.0, 9.6, 8.9], who: [['guy', .8, 2.7, 'wide worried wavy OPEN shirt:#7b827f', { z: 1 }]], items: [{ o: camFront(1.4, 'happy'), at: [-.7, 3.0, 1.4], pop: 0.02 }, { o: hud('02:14 AM', 3.05), at: [0, 3.45, 2] }, say('CAMERA SEES!', 0, 4.4, 0.50, '#1f9d4d', { z: 2.1, w: 2.5 })], f: (t, { I }) => I[0].u.on(1) });
}

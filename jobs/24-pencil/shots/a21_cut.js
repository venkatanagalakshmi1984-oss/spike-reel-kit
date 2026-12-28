// Tarvaata daanni pencil aakaaramlo kostaaru: then it is cut into pencil shapes.
import { Wd, flat, sandE, sawP, say, show } from './pencil.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.8, 8.6], items: [{ o: sandE(3.7), at: [0, 2.7, .4], jit: .015 }, { o: sawP(1.7), at: [-1.9, 4.2, .8], mv: [[0.70, 2.20, [1.6, 3.7, .8]]], spin: -14 }, say('CUT INTO SHAPE!', 0, 5.75, 1.72, '#e01b1b')], shake: .015 });
}

// Sarassu daataaka avatali vaipu metlu digutundi: after the lake it goes down the steps on the other side.
import { Wd, say, shipS, show, skyS, stepG } from './canal.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = stepG(4.2, true), p = G.userData.p;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.0, 8.1], items: [{ o: G, at: [0, 2.8, .5] }, { o: shipS(.92, 'happy'), at: [p[3][0], 2.95 + p[3][1], .4], mv: [[1.37, 1.67, [p[2][0], 2.95 + p[2][1], .4]], [1.87, 2.17, [p[1][0], 2.95 + p[1][1], .4]], [2.37, 2.67, [p[0][0], 2.95 + p[0][1], .4]]] }, say('ACROSS THE LAKE...', 0, 5.8, 0.27, '#2f7fd0', { hide: 1.92 }), say('DOWN THE STEPS!', 0, 5.8, 1.97, '#e01b1b')] });
}

// Ilaa mottam moodu metlu: three steps in all.
import { THREE, Wd, say, shipS, show, skyS, stepG } from './canal.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = stepG(4.2), p = G.userData.p;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.0, 8.1], items: [{ o: G, at: [0, 2.8, .5] }, { o: shipS(.92, 'happy'), at: [p[0][0], 2.95 + p[0][1], .4], mv: [[0.33, 0.63, [p[1][0], 2.95 + p[1][1], .4]], [0.78, 1.08, [p[2][0], 2.95 + p[2][1], .4]], [1.23, 1.63, [p[3][0], 2.95 + p[3][1], .4]]] }, say('THREE STEPS IN ALL', 0, 5.8, 1.03, '#e01b1b')] });
}

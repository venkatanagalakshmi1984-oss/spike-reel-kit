// Malli khaali: the counter board says 0 again, Taatayya cries two fountains.
import { TATA0, Wd, counterBoard, flow, hopA, orchard, play, tree } from './mango.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const c = counterBoard(3.1); c.userData.set(0); const fl = flow(scene, 34, '#5ab8ff', .07, .6), f2 = flow(scene, 34, '#5ab8ff', .07, .6), tr = tree(scene, { x: .9, z: -3.4, s: .9, n: 0 });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [0, 3.0, 9.8], [0, 2.8, 0]], [dur, [0, 2.9, 9.2], [0, 2.7, 0]]],
    toons: [{ who: 'tata', h: 2.9, z: 1.5, base: TATA0, looks: { a: 'half worried open HEAD', b: 'half worried wavy HEAD' }, seq: [[0, 'a/b']], pos: t => [0, hopA(t, 13, .08), .05 * Math.sin(t * 20)] }],
    items: [{ o: c, at: [0, 4.7, .6], pop: 0.10, sway: [.02, 7] }],
    f: t => { fl(t, 1, [-.2, 2.2, 1.7], [-1.9, .1, 1.8], .7, .12, 1.6); f2(t, 1, [.2, 2.2, 1.7], [1.9, .1, 1.8], .7, .12, 1.6); } });
}

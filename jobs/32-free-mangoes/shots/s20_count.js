// Okati padi vanda: the counter climbs, 1, 10, 100, mangoes pop out on the tree.
import { Wd, burst, counterBoard, hopA, orchard, play, popIn, squash, tree } from './mango.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const c = counterBoard(2.7), tr = tree(scene, { x: 0, s: .92, z: -2.0, size: .85, mood: 'happy' }); const bu = burst(scene, 40, '#ffd23c', .08);
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [0, 3.4, 11.0], [0, 3.05, 0]], [dur, [0, 3.2, 10.2], [0, 2.9, 0]]],
    toons: [{ who: 'tata', h: 2.8, z: 1.7, looks: { a: 'happy up smile UP', b: 'happy up grin wave' }, seq: [[0, 'a'], [2.00, 'a/b']], pos: t => [-1.4, t > 2.00 ? hopA(t, 11, .3) : hopA(t, 7, .06)] }, { who: 'amma', h: 2.6, z: 1.7, looks: { a: 'wide up open THINK', b: 'happy up grin UP' }, seq: [[0, 'a'], [2.00, 'b']], pos: t => [1.45, t > 2.00 ? hopA(t + .2, 11, .3) : 0] }],
    items: [{ o: c, at: [0, 3.45, .9] }],
    shake: [[2.00, .07]], f: (t, { I }) => { tr.sway(t, 1.5); const n = t < 0.40 ? 0 : t < 1.30 ? 1 : t < 2.00 ? 10 : 100; c.userData.set(n, n ? '#8dff6a' : '#ff3b3b'); const T = [0.40, 1.30, 2.00], l = T.filter(a => t >= a).pop(); const [a, b] = l !== undefined ? squash(t, l, -.2, .3) : [1, 1]; I[0].g.scale.set(a, b, 1); tr.fruit.forEach((m, i) => m.scale.setScalar(popIn(t, i === 0 ? T[0] : i < 5 ? T[1] + i * .04 : T[2] + i * .04))); bu(t, 2.00, [0, 3.2, 1.9], 3, .9); } });
}

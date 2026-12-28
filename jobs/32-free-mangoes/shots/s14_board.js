// Board pettesaadu: the board drops from the sky, FREE MANGOES.
import { Wd, freeBoard, hopA, orchard, play, squash, tree } from './mango.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: 0, s: .9, z: -2.2, mood: 'shout' });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [0, 3.2, 10.8], [0, 2.9, 0]], [0.50, [0, 3.2, 10.5], [0, 2.9, 0]], [dur, [0, 3.1, 9.8], [0, 2.8, 0]]],
    toons: [{ who: 'tata', h: 2.8, z: 1.6, looks: { a: 'happy up smile hips', b: 'happy up grin OPEN' }, seq: [[0, 'a'], [0.50, 'b']], pos: t => [-1.45, t > 0.50 ? hopA(t, 9, .1) : 0] }],
    items: [{ o: freeBoard(2.7, 2.9), at: [.55, 7, .9], mv: [[0.10, 0.45, [.55, 0, .9], 'in']] }],
    shake: [[0.45, .13]], f: (t, { I }) => { tr.sway(t, 1.5); const [a, b] = squash(t, 0.45, .25); I[0].g.scale.set(a, b, 1); } });
}

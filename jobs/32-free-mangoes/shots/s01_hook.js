// Mamidi pallu FREE ani board pedithe: two thieves read a FREE MANGOES board under a full mango tree and jump in fright.
import { Wd, flat, freeBoard, jumpY, mk, orchard, play, run, squash, tree } from './mango.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: -.2, s: .92 }), b = freeBoard(2.1, 2.75);
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.3, 3.6, 11.8], [0, 3.1, 0]], [dur, [0, 3.2, 10.3], [0, 2.95, 0]]],
    items: [{ o: b, at: [0, 0, .9], sway: [.02, 6] }],
    toons: [{ who: 'pedda', h: 2.9, z: 1.5, legs: t => t > 1.75 ? 'run' : '', looks: { a: ['- - flat SNEAK', mk('calm')], b: ['- - open HEAD', mk('wide')] }, seq: [[0, 'a'], [0.90, 'b']], pos: t => [-1.35, jumpY(t, 0.90, 1.30, .9) + jumpY(t, 1.75, 2.10, .5), 0, ... squash(t, 1.30)] },
      { who: 'chinna', h: 2.6, z: 1.6, legs: t => t > 1.85 ? 'run' : '', looks: { a: ['- - flat SNEAK', mk('left')], b: ['- - open HEAD', mk('wide')] }, seq: [[0, 'a'], [1.05, 'b']], pos: t => { const [x, y] = squash(t, 1.45); return [1.4, jumpY(t, 1.05, 1.45, .9) + jumpY(t, 1.85, 2.20, .5), 0, -x, y]; } }],
    shake: [[1.30, .05]], f: t => { tr.sway(t); } });
}

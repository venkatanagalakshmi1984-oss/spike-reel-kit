// Taatayya happy: Taatayya sleeps like a king on his cot, then CRUNCH CRUNCH.
import { TATA0, Wd, cot, flat, orchard, play, say, tree, zzz } from './mango.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const ct = cot(); ct.position.set(0, 0, .9); scene.add(ct); const Z = zzz(.9); const tr = tree(scene, { x: 1.9, z: -4.2, s: .8 });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.4, 2.8, 9.0], [0, 2.1, 0]], [dur, [0, 2.6, 8.0], [0, 2.0, 0]]],
    toons: [{ who: 'tata', h: 3.5, z: 1.0, base: TATA0, looks: { a: 'shades up smile BELLY', b: 'wide up flat BELLY' }, seq: [[0, 'a'], [1.50, 'b']], pos: t => [1.45, 1.22 + .015 * Math.sin(t * 4), 1.5, 1, 1] }],
    items: [{ o: Z, at: [-1.2, 2.9, 1.2], hide: 1.30, sway: [.1, 4], bob: [.12, 3] }, say('CRUNCH', .6, 3.6, 1.30, '#ffd23c', { rot: .12, w: 1.8 }), say('CRUNCH', -.5, 4.5, 1.75, '#ff8fc0', { rot: -.1, w: 1.8 })], shake: [[1.30, .04], [1.75, .04]], f: t => tr.sway(t) });
}

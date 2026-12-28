// Podduna choosthe chettu khaali: in the morning the tree is empty, Taatayya's jaw drops, one leaf falls.
import { Wd, clamp01, hopA, jumpY, line, orchard, pic, play, poly, say, sm, squash, tree } from './mango.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: .35, s: .9, n: 0 }); const lf = pic(300, 160, .5, g => { poly(g, [[14, 80], [140, -20, 286, 80], [140, 180, 14, 80]], '#6cc04f', 12); line(g, [[40, 80], [260, 80]], '#2c7a22', 8); }); scene.add(lf);
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [.2, 3.1, 11.0], [.1, 2.9, 0]], [1.20, [.1, 3.0, 10.6], [0, 2.8, 0]], [1.45, [-.4, 2.6, 7.4], [-.5, 2.35, 0], 46], [dur, [-.4, 2.6, 7.2], [-.5, 2.35, 0], 46]],
    toons: [{ who: 'tata', h: 3.0, z: 1.4, legs: t => t < 0.80 ? 'walk' : '', looks: { a: 'happy up smile', b: 'shock up open HEAD' }, seq: [[0, 'a'], [1.15, 'b']], pos: t => [sm(t, 0, 0.80, -3.2, -.75), t < 0.80 ? hopA(t, 8, .1) : jumpY(t, 1.15, 1.45, .5), 0, ... squash(t, 1.45)] }],
    items: [say('NO MANGOES!', -.5, 4.2, 1.45, '#e01b1b', { w: 2.4 })],
    shake: [[1.45, .07]], f: t => { tr.sway(t, .6); const u = clamp01(t / dur); lf.position.set(1.1 + .5 * Math.sin(u * 14), 4.3 - u * 4, 1.4); lf.rotation.z = Math.sin(u * 14) * .8; } });
}

// Godani koottesaadu: Taatayya smashes his own wall, bricks fly.
import { Wd, boom, h1, hammer, jumpY, orchard, play, squash, tree, wall } from './mango.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: 0, s: .9, z: -2.4, n: 7 }), w = wall(7, 6); w.g.position.z = -.1; scene.add(w.g);
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [0, 3.0, 9.8], [0, 2.7, 0]], [dur, [0, 3.1, 10.3], [0, 2.8, 0]]],
    toons: [{ who: 'tata', h: 3.0, z: 1.7, looks: { a: 'wide angry shout SWING1', b: 'happy angry grin SWING2' }, seq: [[0, 'a'], [0.45, 'b']], pos: t => [-1.1, jumpY(t, 0.10, 0.48, .7), t < 0.45 ? .15 : -.1, ... squash(t, 0.48)] }],
    items: [{ o: hammer(1.6), at: [-.3, 3.5, 1.8] }, { o: boom('DHAM!', 3.0), at: [.5, 3.7, 1.5], pop: 0.48, hide: 1.40 }],
    shake: [[0.48, .16], [0.78, .06]], f: (t, { I }) => { tr.sway(t, 2); const k = t > 0.45; I[0].g.position.set(k ? .15 : -.35, k ? 2.1 : 3.7 + jumpY(t, 0.10, 0.48, .7), 1.8); I[0].g.rotation.z = k ? -1.35 : .35; const q = Math.max(0, t - 0.48); w.back.visible = q <= 0; w.B.forEach(({ b, p }, i) => { const a = h1(i) * 6.28, v = 2.5 + h1(i + 40) * 5; b.position.set(p.x + Math.cos(a) * v * q * 1.3, Math.max(.2, p.y + (2 + h1(i + 80) * 6) * q - 11 * q * q), p.z + (h1(i + 20) - .35) * 5 * q); b.rotation.set(q * 7 * h1(i), q * 6 * h1(i + 3), q * 8 * h1(i + 6)); }); } });
}

// BURP: Taatayya stares, Tiger burps, the last leaf flies off. Loops back to the board.
import { Wd, boom, breathe, clamp01, fatTiger, flat, h1, orchard, pic, play, poly, squash, tree } from './mango.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: .2, s: .92, z: -1.8, n: 0 }), d = fatTiger(2.6); const L = [0, 1, 2, 3, 4, 5].map(i => { const l = pic(300, 160, .42, g => { poly(g, [[14, 80], [140, -20, 286, 80], [140, 180, 14, 80]], '#6cc04f', 12); }); scene.add(l); return l; });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [0, 3.1, 9.8], [0, 2.75, 0]], [dur, [0, 3.3, 10.3], [0, 2.9, 0]]],
    toons: [{ who: 'tata', h: 2.9, z: 1.2, looks: { a: 'shock worried flat', b: 'shock worried wavy HEAD' }, seq: [[0, 'a'], [0.65, 'b']], pos: t => [-1.25, 0, t > 0.65 ? .14 : 0, 1, breathe(t)] }],
    items: [{ o: d, at: [.72, 1.06, 1.5] }, { o: boom('BURP!', 2.4, '#b6f06a'), at: [.6, 4.0, 1.8], pop: 0.65 }],
    shake: [[0.65, .09], [0.95, .05]], f: (t, { I }) => { tr.sway(t, t > 0.65 ? 5 : 1); d.userData.wag(t); const [a, b] = squash(t, 0.65, -.3, .7); I[0].g.scale.set(a, b, 1); L.forEach((l, i) => { const u = clamp01((t - 0.65) / 1.1); l.visible = u > 0; l.position.set(-.5 + i * .3 + (i - 2.5) * u * 1.6, 4.4 + Math.sin(u * 3) * 1.4 + h1(i) - u, 1.6); l.rotation.z = u * 9 + i; }); } });
}

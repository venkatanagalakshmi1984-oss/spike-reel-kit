// Plan okati pedda godaa: plan one, a big wall grows brick by brick in front of the tree.
import { Wd, clamp01, flat, hammer, hopA, jumpY, orchard, play, say, squash, tree, wall } from './mango.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: 0, s: .9, z: -1.8 }), w = wall(7, 6); w.g.position.z = .1; scene.add(w.g); w.back.visible = false;
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [-.3, 3.3, 10.8], [0, 2.85, 0]], [dur, [.2, 3.0, 9.8], [0, 2.7, 0]]],
    toons: [{ who: 'tata', h: 3.0, z: 1.5, looks: { a: 'happy angry grin SWING1', b: 'dot angry flat SWING2', c: 'happy up grin hips' }, seq: [[0, 'a/b'], [1.65, 'c']], pos: t => [-1.0, t < 1.65 ? hopA(t, 12, .1) : jumpY(t, 1.65, 1.90, .3), 0, ... squash(t, 1.90)] }],
    items: [{ o: hammer(1.0), at: [-.1, 2.6, 1.6], hide: 1.65 }, say('PLAN 1', 0, 5.75, 0.20, '#2f7fd0')],
    shake: [[1.70, .06]], f: (t, { I }) => { tr.sway(t); for (const { b, r, i, p } of w.B) { const at = .08 + r * .22 + (i % 4) * .05, u = clamp01((t - at) / .16); b.visible = u > 0; b.position.y = p.y + (1 - u * u) * 1.6; } w.back.visible = t > 1.60; const k = Math.floor(t * 8) % 2; I[0].g.rotation.z = k ? -1.2 : .3; I[0].g.position.set(k ? .25 : -.2, k ? 1.95 : 3.0, 1.6); } });
}

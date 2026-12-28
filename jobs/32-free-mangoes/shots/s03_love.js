// Ee Taatayya ki ee chettu ante praanam: Taatayya hugs his mango tree, the mangoes smile.
import { Wd, breathe, heart, orchard, play, tree } from './mango.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const tr = tree(scene, { x: .55, s: .9 }); const H = [0, 1, 2].map(() => { const h = heart(.6); scene.add(h); return h; });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [1.0, 3.2, 10.8], [.2, 3.0, 0]], [dur, [0, 2.8, 9.0], [.05, 2.65, 0]]],
    toons: [{ who: 'tata', h: 3.0, z: .5, looks: { a: 'happy up smile HUG', b: 'happy up grin HUG' }, seq: [[0, 'a'], [1.40, 'b']], pos: t => [-.75 + .05 * Math.sin(t * 5), 0, -.06 + .05 * Math.sin(t * 5), 1, breathe(t, .02, 10)] }],
    f: t => { tr.sway(t, 1.6); H.forEach((h, i) => { const u = (t * .7 + i / 3) % 1; h.position.set(-1.1 + .3 * Math.sin(u * 7 + i * 2) + i * .15, 2.9 + u * 2.3, 1.6); h.scale.setScalar(.3 + u * .8); h.material.opacity = 1 - u * u; }); } });
}

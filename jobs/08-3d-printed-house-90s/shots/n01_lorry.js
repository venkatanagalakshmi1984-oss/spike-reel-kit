// Lorry lo vachchina aa printer ni choosi: a lorry brings the smiling printer into the village.
import { Wd, actor, box, clamp01, cyl, face, h1, lorry, puffs, run, yard } from './ninety.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const L = lorry(); L.rotation.y = -.42; L.scale.setScalar(.72); scene.add(L); const hd = box(1.9, 1.5, 1.1, '#f4f1ea', -.85, 1.95, 0); L.add(hd); const f = face('happy', 1.7); f.position.set(-.85, 1.98, .57); L.add(f); L.add(cyl(.14, .9, '#ffb703', -2.2, 1.6, .3)); for (const x of [-1.5, -.2]) L.add(box(.08, 1.56, 1.16, '#e01b1b', x, 1.95, 0)); const a = await actor(stage, 'pinni', { a: { eyes: 'wide', brow: 'up', mouth: 'open', pose: 'point' } }, [-1.35, 0, 2.4], 2.1); const pf = puffs(scene, 16, '#e9dcc0', .8);
  return run(stage, dur, [{ t: 0, pos: [0, 3.0, 11], look: [0, 2.7, 0], fov: 46 }, { t: dur, pos: [0, 2.9, 10], look: [0, 2.6, 0], fov: 46 }], t => { const u = Wd.ease(clamp01(t / .9)); L.position.set(-6 + 6.05 * u, .04 * Math.abs(Math.sin(t * 16)) * (1 - u) + .6, -.4 - 1.2 * (1 - u)); L.position.y -= .6; a.bob(t, .06, 9); pf.forEach((s, i) => { const k = (h1(i) + t * 1.4) % 1; s.position.set(L.position.x - 2 - k * 1.4, .3 + k * .7, .5); s.material.opacity = u < .98 ? (1 - k) * .8 : 0; }); });
}

// Ee printer tea break koodaa adagadu: the workers sip tea while the printer keeps going.
import { Wd, actor, clamp01, cup, gantry, layers, popIn, run, yard } from './ninety.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const w = layers(3.2, 1.8, 12, .2); w.position.z = -1.2; scene.add(w); const g = gantry(4.6, 6); g.position.z = -1.2; scene.add(g); const A = []; for (const [n, x] of [['worker', -1.4], ['engineer', .75]]) { const a = await actor(stage, n, { a: { eyes: 'happy', brow: 'up', mouth: 'smile', pose: 'point' }, b: { eyes: 'dot', brow: 'up', mouth: 'open', pose: 'point' } }, [x, 0, 2], 2.4); A.push(a); } const C = [-.62, 1.5].map(x => { const c = cup(.62); c.position.set(x, 1.85, 2.3); scene.add(c); return c; });
  return run(stage, dur, [{ t: 0, pos: [0, 3.3, 11], look: [0, 3.0, 0], fov: 46 }, { t: dur, pos: [0, 3.2, 10], look: [0, 3.0, 0], fov: 46 }], t => { const p = w.userData.grow(.25 + .75 * clamp01(t / dur)); g.userData.head(p[0], p[1] + .1); A.forEach((a, i) => { a.set(t > 1.21 ? 'b' : 'a'); a.bob(t + i * .3, .04, 6); }); C.forEach((c, i) => { c.rotation.z = .1 * Math.sin(t * 5 + i); c.scale.setScalar(popIn(t, 0.75 + i * .12)); }); });
}

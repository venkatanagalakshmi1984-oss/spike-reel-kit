// Tarvata, inka pedda chakram pettadu: now a ridiculous giant wheel towers over the engineer.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const w = wheel(3.4, 2); w.position.set(-8.6, 2.9, 1.2); scene.add(w); const p = puffs(scene, 12, '#cfe8f7', 2);
  const a = await actor(stage, 'engineer', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'wave' }, b: { eyes: 'dot', brow: 'smug', mouth: 'smirk', pose: 'hips' } }, [-11.0, 0, 7.2]);
  return run(stage, dur, [{ t: 0, pos: [-10, 1.4, 14.5], look: [-9.7, 2.0, 3], fov: 50 }, { t: dur, pos: [-9.8, 2.6, 18.5], look: [-9.5, 2.6, 3], fov: 50 }], t => { v.tick(t, .18); const u = clamp01((t - .15) / .5); w.position.y = 2.9 + 12 * (1 - u) * (1 - u); w.userData.spin.rotation.z = -t * .45; a.set(t > 1.73 ? 'a' : 'b'); a.bob(t, .04); p.forEach((s, i) => { const k = clamp01((t - .6) / .8); s.position.set(-8.6 + (h1(i) - .5) * 7, k * 2.6 * h1(i + 4), 3); s.material.opacity = k > 0 ? (1 - k) * .8 : 0; }); }, { shake: t => t > .62 && t < .9 ? .05 : 0 });
}

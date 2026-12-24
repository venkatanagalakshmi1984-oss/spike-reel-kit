// Velugutunna illu choopinche board: HOUSES WITH LIGHTS board, dark village behind, everyone waits.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const v = valley(stage, { night: true }); stage.hemi.intensity = 1.2; const b = board(); b.position.set(-10, 0, 5.6); scene.add(b); const L = new THREE.PointLight('#ffe0a8', 40, 16, 2); L.position.set(-10, 4.5, 11.5); scene.add(L);
  const a = await actor(stage, 'engineer', { a: { eyes: 'shades', brow: 'none', mouth: 'smirk', pose: 'point' } }, [-11.4, 0, 7.2]); const c = await actor(stage, 'tata', { a: { eyes: 'half', brow: 'angry', pose: 'hips' } }, [-8.6, 0, 7.2], 2.0);
  return run(stage, dur, [{ t: 0, pos: [-12, 1.7, 18], look: [-10, 2.75, 5], fov: 50 }, { t: dur, pos: [-9.7, 2.3, 16], look: [-10, 2.7, 5], fov: 48 }], t => { v.tick(t); a.bob(t); c.bob(t, .02, 5); });
}

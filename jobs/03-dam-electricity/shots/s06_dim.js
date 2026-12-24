// Bulb veligindi: the bulb lights... barely. Sleepy face, faint flicker.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const v = valley(stage, { night: true }); const b = bulb(.62, 'sleep'); b.position.set(-10, 2.35, 7); scene.add(b); scene.add(cyl(.07, 1.6, '#6b4524', -10, .65, 7)); const L = new THREE.PointLight('#ffc46a', 3, 6, 2); L.position.set(-10, 2.4, 8.6); scene.add(L);
  return run(stage, dur, [{ t: 0, pos: [-10, 2.2, 11.4], look: [-10, 2.1, 6], fov: 44 }, { t: dur, pos: [-10, 2.2, 10.5], look: [-10, 2.12, 6], fov: 44 }], t => { const k = t < 0.31 ? 0 : .16 + .1 * (Math.floor(t * 11) % 3 === 0 ? 1 : 0); b.userData.set(k); L.intensity = 2 + k * 14; });
}

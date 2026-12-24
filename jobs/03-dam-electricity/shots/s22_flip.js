// sunna, padi, vanda: macro on the number flipping 0 > 10 > 100.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const v = valley(stage, { night: true }); const b = board(); b.position.set(-10, 0, 5.6); scene.add(b); const L = new THREE.PointLight('#ffe0a8', 40, 16, 2); L.position.set(-10, 4.5, 11.5); scene.add(L);
  return run(stage, dur, [{ t: 0, pos: [-9.5, 3.4, 12.6], look: [-10, 3.25, 5], fov: 48 }, { t: dur, pos: [-10.2, 3.4, 11.9], look: [-10, 3.2, 5], fov: 48 }], t => { b.userData.show(t, [[0, '0'], [1.14, '10'], [1.98, '100']]); v.houses.forEach((h, i) => h.userData.lit(t > 1.98 ? (i % 2) : t > 1.14 ? (i % 6 === 0 ? 1 : 0) : 0)); });
}

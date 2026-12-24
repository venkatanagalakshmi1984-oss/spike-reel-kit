// ettu nunchi dookite ooru: water leaps from the dam and the whole town glows.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const v = valley(stage, { night: true }); stage.hemi.intensity = 1.35; const d = dam(stage, { X: 14, level: 11 }); const L = new THREE.PointLight('#cfe6ff', 260, 46, 1.6); L.position.set(-2, 13, 14); scene.add(L);
  return run(stage, dur, [{ t: 0, pos: [-13, 5.0, 10], look: [8, 4.6, -3], fov: 54 }, { t: dur, pos: [-24, 9, 9], look: [2, 3.4, -5.5], fov: 58 }], t => { v.tick(t, .9); d.tick(t); d.flow(t, 1); const k = t > 1.33; v.houses.forEach((h, i) => h.userData.lit(t > 0.93 + h1(i) * .5 ? 1 : 0)); v.lamps.forEach(l => l.userData.lit(k ? 1 : 0)); }, { shake: () => .012 });
}

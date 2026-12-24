// oorantaa lights velugutaayi: night, houses light up one after another.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const v = valley(stage, { night: true });
  return run(stage, dur, [{ t: 0, pos: [-10, 7, 13], look: [-10, 4, -12], fov: 54 }, { t: dur, pos: [-10, 11, 15], look: [-10, 3, -14], fov: 54 }], t => { v.tick(t); v.houses.forEach((h, i) => h.userData.lit(t > .3 + h1(i + 5) * 1.0 ? 1 : 0)); v.lamps.forEach((l, i) => l.userData.lit(t > .5 + i * .15 ? 1 : 0)); });
}

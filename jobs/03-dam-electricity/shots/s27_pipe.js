// kindunna neellani pipe-loki tostundi: camera chases the water squeezing down the pipe.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const c = damCut(stage, {});
  return run(stage, dur, [{ t: 0, pos: [2.4, -.6, 8.4], look: [1.8, -1.7, 0], fov: 46 }, { t: dur, pos: [-1.6, -2.2, 9.6], look: [-1.5, -3.0, 0], fov: 46 }], t => c.tick(t, 1.7), { shake: () => .008 });
}

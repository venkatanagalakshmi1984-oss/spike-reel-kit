// "Neekemaina pichcha?": the mob points straight at the camera.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const c = await crowd(stage, 21, { cx: -10, cz: 7.9, w: 6.6, rows: 3, dz: .8 });
  return run(stage, dur, [{ t: 0, pos: [-10, 1.6, 13.2], look: [-10, 1.55, 4], fov: 48 }, { t: dur, pos: [-10, 1.6, 12.0], look: [-10, 1.5, 4], fov: 48 }], t => { v.tick(t); c.tick(t, .2); }, { shake: () => .022 });
}

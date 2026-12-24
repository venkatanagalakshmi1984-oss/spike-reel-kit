// okka gate terichaadu: the red gate lifts and a wall of water blasts out.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const d = dam(stage, { X: 14, level: 11 });
  return run(stage, dur, [{ t: 0, pos: [-8, 3.4, 6.5], look: [11, 3.0, -.5], fov: 50 }, { t: dur, pos: [-13, 6.4, 9], look: [10, 4.4, -1], fov: 52 }], t => { v.tick(t, .9); d.tick(t); d.flow(t, clamp01((t - .3) / .45)); }, { shake: t => t > .4 ? .035 : 0 });
}

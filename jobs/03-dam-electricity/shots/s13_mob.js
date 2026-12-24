// Oorantaa godava: the whole village marches in, furious.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const c = await crowd(stage, 24, { cx: -10, cz: 7.4, w: 8.6, rows: 4, dz: .8 });
  return run(stage, dur, [{ t: 0, pos: [-10, 3.2, 17.5], look: [-10, 1.9, 4], fov: 48 }, { t: dur, pos: [-10, 2.2, 14.6], look: [-10, 1.6, 4], fov: 48 }], t => { v.tick(t); c.tick(t, .16); }, { shake: () => .012 });
}

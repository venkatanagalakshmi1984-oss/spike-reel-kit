// Neellu kharchu kooda avvavu: cutaway, WATER USED meter stays at 0.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const c = damCut(stage, {}); const m = sign('WATER USED', 2.9, .75, { bg: '#14181c', px: 132 }); m.position.set(2.85, 2.3, .4); const z = sign('0', 1.5, 1.5, { bg: '#14181c', fg: '#8dff6a', px: 850 }); z.position.set(2.85, 1.05, .4); scene.add(m, z);
  return run(stage, dur, [{ t: 0, pos: [.6, .5, 19], look: [.7, -1.2, 0], fov: 46 }, { t: dur, pos: [.1, .5, 17.6], look: [.6, -1.2, 0], fov: 46 }], t => { c.tick(t, 1); m.scale.setScalar(popIn(t, .3)); z.scale.setScalar(popIn(t, .5)); });
}

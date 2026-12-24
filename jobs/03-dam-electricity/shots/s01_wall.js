// Paare nadini goda katti aapeste: a hill-high wall slams down across the flowing river.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const d = dam(stage, { X: 14 }); const p = puffs(scene, 26, '#d9c9a8', 4);
  return run(stage, dur, [{ t: 0, pos: [-17, 6, 9], look: [10, 5, -1], fov: 52 }, { t: dur, pos: [-14, 7, 8], look: [12, 5.5, -1], fov: 52 }], t => { v.tick(t, t < 1.10 ? .5 : .05); d.tick(t); const u = clamp01((t - 0.55) / .55); d.g.position.y = 34 * (1 - u * u); d.g.visible = true;
    p.forEach((s, i) => { const k = clamp01((t - 1.10) / 1.2); s.position.set(9 - h1(i) * 5 * (.4 + k), .5 + k * 3 * h1(i + 9), (h1(i + 20) - .5) * 26); s.material.opacity = k > 0 ? (1 - k) * .8 : 0; s.scale.setScalar(2 + k * 5); }); }, { shake: t => t > 1.10 && t < 1.70 ? .09 : 0 });
}

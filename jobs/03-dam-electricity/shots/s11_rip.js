// Anduke oka roju, chakraalanni peekesi: engineer flings the wheels away, spinning through the air.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const W = [wheel(1.4), wheel(2.2, 1.4), wheel(1.0)]; W.forEach(w => scene.add(w));
  const a = await actor(stage, 'engineer', { set: { eyes: 'dot', brow: 'angry', mouth: 'flat', pose: 'hips' }, heave: { eyes: 'dot', brow: 'angry', mouth: 'shout', arms: [[-60, 150, -110, 80, -100, -20], [60, 150, 110, 80, 100, -20]] } }, [-10.6, 0, 7.2], 2.2);
  return run(stage, dur, [{ t: 0, pos: [-10, 1.7, 14.4], look: [-9.8, 1.9, 4], fov: 48 }, { t: dur, pos: [-10.3, 1.5, 13.2], look: [-9.9, 2.2, 4], fov: 50 }], t => { v.tick(t, .18); a.set(t < 1.73 ? 'set' : 'heave'); a.bob(t, t > 1.73 ? .1 : .01, 11); W.forEach((w, i) => { const u = t - (1.78 + i * .32); if (u < 0) { w.position.set([-8.6, -7.2, -12.8][i], [1, 1.5, .7][i], [3.8, .4, 3.2][i]); w.userData.spin.rotation.z = -t * .6; w.rotation.z = 0; } else { w.position.set([-8.6, -7.2, -12.8][i] + u * [5, 4, -5][i], [1, 1.5, .7][i] + 9 * u - 4 * u * u, [3.8, .4, 3.2][i] - u * 4); w.rotation.z = -u * [7, 5, -8][i]; } }); });
}

// Oori engineer mundu, nadilo oka chakram pettadu: engineer and a small water wheel in the slow river.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 3.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const v = valley(stage, {}); const w = wheel(1.35); w.position.set(-9.05, .85, 3.9); scene.add(w); const f = dots(scene, 60, { r: .07, color: '#dff4ff', glow: .3 });
  const a = await actor(stage, 'engineer', { idle: { eyes: 'dot', brow: 'up', mouth: 'smile', pose: 'hips' }, show: { eyes: 'happy', brow: 'up', mouth: 'grin', arms: [[-60, 150, -90, 230, -92, 300], [60, 150, 130, 130, 190, 150]] } }, [-11.2, 0, 6.8]);
  return run(stage, dur, [{ t: 0, pos: [-10.6, 2.6, 15.5], look: [-9.85, 1.8, 3], fov: 48 }, { t: dur, pos: [-10, 1.9, 13.4], look: [-9.85, 1.5, 3], fov: 48 }], t => { v.tick(t, .18); w.userData.spin.rotation.z = -t * .7; const u = clamp01(t / .5); w.position.y = .85 + 3 * (1 - u) * (1 - u); a.set(t > 2.27 ? 'show' : 'idle'); a.bob(t, .03); for (let i = 0; i < 60; i++) { const k = (h1(i) + t * .8) % 1; f.put(i, -8.2 - k * 2.2, -.3 + Math.sin(k * 3.14) * .35 * h1(i + 5), 4 + (h1(i + 9) - .5) * 1.2); } });
}

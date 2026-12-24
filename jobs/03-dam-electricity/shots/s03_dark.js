// Choodandi, ee oollo raatrayite enta cheekatante: pitch-dark village, only blinking eyes.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, waterTank, tube, puffs, dots, h1, blueSky, umbrella, run, mask, sack, stripes, TATA, waterMat, house, palm, lamp, stars, hill, valley, wheel, bulb, dam, arrow, turbine, damCut, generator, bolt, board } from './village.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  const v = valley(stage, { night: true }); stage.hemi.intensity = .45; stage.sun.intensity = .25;
  const eye = canvasTex(256, 128, g => { for (const x of [66, 190]) { g.beginPath(); g.ellipse(x, 64, 46, 40, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(x + 8, 64, 17, 0, 7); g.fillStyle = '#111'; g.fill(); } });
  const E = [[-11.6, 1.5, 6.6, .75], [-8.5, 1.9, 6.2, .7], [-10.1, 2.7, 4.6, .6], [-12.6, 3.3, 1, .7], [-7.9, 3.4, 0, .6], [-10.2, 4.3, -3, .7], [-9.0, .85, 7.4, .5]].map(([x, y, z, s]) => { const e = decal(eye, s, s / 2, { lit: 1 }); e.position.set(x, y, z); scene.add(e); return e; });
  return run(stage, dur, [{ t: 0, pos: [-10, 3.2, 15], look: [-10, 3.4, 0], fov: 50 }, { t: dur, pos: [-10, 2.6, 12.6], look: [-10, 2.7, 0], fov: 50 }], t => { v.tick(t); E.forEach((e, i) => { e.visible = t > .5 + i * .38; const b = (t * 1.1 + h1(i) * 3) % 1.6; e.scale.y = b < .12 ? .1 : 1; }); });
}

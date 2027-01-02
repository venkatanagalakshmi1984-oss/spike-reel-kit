// The roof can fall!
import { FY, Wd, art, boom, clamp01, dustT, face, galT, lerp, sayT, slabT, workT } from './coal.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.30 boom 0.70
  return art(stage, dur, { fg: (g, t) => { galT(g, t, { face: 'a' }); workT(g, 540 + Math.sin(t * 22) * 12, FY - 4, 430, 'o', 'up'); for (let i = 0; i < 7; i++) { const a = -0.25 + i * .15, q = clamp01((t - a) / .5); if (t < a) continue; slabT(g, [200, 880, 330, 770, 130, 960, 300][i], lerp(560, 1120 - (i > 3 ? 70 : 0), q * q), .95, i * .9 + q * 1.4, i); dustT(g, [200, 880, 330, 770, 130, 960, 300][i], 1140, (t - a - .45) / .6, 130); } }, items: [sayT('పైకప్పు కూలొచ్చు!', 0, 5.5, -.5, '#e01b1b')], shake: [[0.25, .09], [0.60, .09], [0.90, .08]] });
}

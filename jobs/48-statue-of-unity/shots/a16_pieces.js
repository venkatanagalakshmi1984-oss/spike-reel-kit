// So thousands of pieces, fixed one by one on the cage.
import { Wd, art, clamp01, ez, h1, landT, lerp, pk, plcT, sayT, statT } from './statue.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.67 pop 1.97 pop 2.37 pop 2.77 rush 3.07
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const k = clamp01((t - 1.57) / 2.1); statT(g, 400, 1190, .88, { core: 1, cage: 1, plate: k, full: 0 }); for (let i = 0; i < 12; i++) { const a = 0.57 + i * .07, go = 1.57 + i * .17, q = ez((t - go) / .3), x0 = 740 + (i % 3) * 120, y0 = 560 + Math.floor(i / 3) * 140; if (q < 1) plcT(g, lerp(x0, 400, q), lerp(y0, 1150 - k * 860, q), .8 * pk(t, a) * (1 - q * .6), h1(i) * .5 - .25, i % 2 ? '#a9733c' : '#b57d44'); } }, items: [sayT('వేల కంచు ముక్కలు', 0, 5.5, 0.67, '#8a6a44', { hide: 1.97 }), sayT('ఒక్కొక్కటి బిగించారు', 0, 5.5, 2.01, '#1f9d4d')] });
}

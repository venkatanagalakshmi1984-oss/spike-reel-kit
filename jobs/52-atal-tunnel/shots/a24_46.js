// Now it is forty six kilometres shorter from Manali to Leh.
import { Wd, art, at, boom, carT, cir, ez, flatT, lerp, line, pk, rr, sayT, tagT, txtT } from './atal.js';
export async function build({ dur = 3.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.40 pop 1.10 boom 2.40 ding 3.10
  return art(stage, dur, { bg: g => flatT(g, '#e3f3da', '#5d9a63'), fg: (g, t) => { const k = ez((t - 1.20) / .8); g.setLineDash([34, 26]); line(g, [[200, 980], [260, 440, 540, 470], [820, 440, 880, 980]], '#9aa3ab', 20); g.setLineDash([]); line(g, [[200, 980], [lerp(200, 880, k), 980]], INK, 62); line(g, [[200, 980], [lerp(200, 880, k), 980]], '#4a4f57', 42); carT(g, lerp(200, 800, ez((t - 1.30) / 1.6)), 964, .55, '#e63946', 'h'); for (const [x, s, a, c] of [[200, 'మనాలి', 0.30, '#1f9d4d'], [880, 'లేహ్', 1.00, '#8338ec']]) { cir(g, x, 980, 44 * pk(t, a) + .01, c, 14); tagT(g, s, x, 1110, null, null, '#fff', pk(t, a), 72); } at(g, 540, 690, pk(t, 1.80), () => { rr(g, -260, -110, 520, 210, 44, '#fff', INK, 16); txtT(g, '−46 కి.మీ', 0, 0, 116, '#e01b1b'); }); }, items: [sayT('46 కి.మీ తగ్గింది!', 0, 5.5, 1.80, '#1f9d4d')], shake: [2.45] });
}

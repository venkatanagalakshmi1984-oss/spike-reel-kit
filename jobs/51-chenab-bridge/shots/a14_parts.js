// Step two, the arch: from both hills at once, piece after piece.
import { AX, AY, Wd, archT, art, clamp01, ez, gorgeT, lerp, pk, ropeT, sayT, tagT } from './chenab.js';
export async function build({ dur = 5.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 pop 2.67 pop 3.57 pop 4.17 pop 4.77
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { const k = clamp01((t - 1.57) / 3.3) * .72, n = Math.floor(k * 12) / 12, f = ez((k * 12) % 1); archT(g, n + f / 12, n + f / 12); const u = Math.min(.5, (n + 1 / 12) * .5); ropeT(g, 1, AX(u), lerp(440, AY(u), k > 0 ? f : 0), t > 1.47 && f < .95 ? 1 : 0); tagT(g, 'ఇటు నుంచి', 250, 1110, 250, 960, '#fff', pk(t, 1.67), 54); tagT(g, 'అటు నుంచి', 830, 1110, 830, 960, '#fff', pk(t, 1.97), 54); }, items: [sayT('2. వంపు కట్టడం', 0, 5.5, 0.27, '#e01b1b', { hide: 3.37 }), sayT('ముక్క తర్వాత ముక్క', 0, 5.5, 3.41, '#2f7fd0')] });
}

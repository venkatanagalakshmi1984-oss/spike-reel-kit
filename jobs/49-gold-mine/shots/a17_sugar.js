// As sugar dissolves in water...
import { Wd, art, clamp01, h1, line, pk, roomT, rr, sayT, tagT, tubT } from './mine.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.20 rush 0.80
  return art(stage, dur, { bg: g => roomT(g, '#ffe3b8', 1180), fg: (g, t) => { const k = clamp01((t - 0.60) / 1.1); tubT(g, 540, 1170, 400, 560, .72, '#7cc8f2', t, () => { for (let i = 0; i < 20; i++) { const s = 30 * (1 - clamp01(k * 1.4 - h1(i) * .4)); if (s > 1) rr(g, 400 + (i % 5) * 62 + h1(i) * 14 - s / 2, 1130 - Math.floor(i / 5) * 44 - s / 2, s, s, 5, '#fff', INK, 5); } }); line(g, [[600 + Math.sin(t * 9) * 50, 480], [560 - Math.sin(t * 9) * 40, 1060]], INK, 30); line(g, [[600 + Math.sin(t * 9) * 50, 480], [560 - Math.sin(t * 9) * 40, 1060]], '#c9d2da', 15); tagT(g, 'చక్కెర', 860, 1060, 690, 1110, '#fff', pk(t, 0.08), 60); tagT(g, 'నీళ్ళు', 220, 860, 400, 880, '#2f7fd0', pk(t, 0.60), 60); }, items: [sayT('చక్కెర కరిగినట్టు...', 0, 5.5, 0.20, '#2f7fd0')] });
}

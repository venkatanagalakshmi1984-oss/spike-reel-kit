// So when salt water boils over on the gas, the flame turns yellow.
import { Wd, art, cir, clamp01, flamT, line, pk, roomT, rr, sayT, stovT, tagT } from './fire.js';
export async function build({ dur = 4.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 2.53 zap 3.33 ding 3.83
  return art(stage, dur, { bg: g => roomT(g, '#ffd9c4', 1180), fg: (g, t) => { const y = t > 2.93 ? 1 : 0, b = clamp01((t - 2.13) / .7); stovT(g, 540, 1180, t, y); if (y) flamT(g, 540, 1070, 1.1, t, '#ffd23c', '#fff6c0'); rr(g, 330, 700, 420, 290, 26, '#b9c2ca', INK, 20); for (const X of [300, 780]) rr(g, X - 34, 780, 68, 40, 14, INK, INK, 6); for (let i = 0; i < 9; i++) cir(g, 350 + i * 48, 700 - Math.abs(Math.sin(t * 7 + i)) * 34, 44, '#eaf7ff', 9); if (b > 0) for (const s of [-1, 1]) line(g, [[540 + s * 216, 700], [540 + s * 224, 700 + 300 * b]], '#bfe6fa', 38); tagT(g, 'ఉప్పు నీళ్ళు', 540, 850, null, null, '#fff', pk(t, 1.63), 64); tagT(g, 'పసుపు మంట!', 830, 1120, 690, 1040, '#ffd23c', pk(t, 3.43), 58); }, items: [sayT('ఉప్పు నీళ్ళు పొంగితే?', 0, 5.5, 1.53, '#8338ec', { hide: 3.23 }), sayT('మంట పసుపు!', 0, 5.5, 3.27, '#e01b1b')] });
}

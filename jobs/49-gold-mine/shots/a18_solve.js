// ...the gold dissolves in it, and only the rock is left.
import { Wd, art, at, boulT, cir, clamp01, flatT, h1, nugT, pk, sayT, tagT, tubT } from './mine.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.73 ding 1.43 pop 2.13
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { const k = clamp01((t - 0.43) / 1.2); tubT(g, 540, 1170, 660, 700, .8, k > .05 ? '#4fd0a8' : '#35c6b4', t, () => { g.fillStyle = 'rgba(255,201,40,' + .55 * k + ')'; g.fillRect(200, 620, 700, 560); for (let i = 0; i < 9; i++) { const s = .7 * (1 - clamp01(k * 1.3 - h1(i) * .3)); if (s > .03) nugT(g, 280 + (i % 5) * 130, 760 + Math.floor(i / 5) * 120 + Math.sin(t * 4 + i) * 12, s, i); } for (let i = 0; i < 40; i++) if (k > .3) { const q = (h1(i) + t * .2) % 1; cir(g, 230 + h1(i + 2) * 620, 660 + q * 360, 5, '#fff0a8', 0); } for (let i = 0; i < 14; i++) at(g, 250 + i * 46, 1140 - (i % 2) * 36, .13, () => boulT(g, 0, 0, 1), i); }); tagT(g, 'రాయి మిగిలింది', 540, 1090, null, null, '#4a4f57', pk(t, 1.83), 58); tagT(g, 'బంగారం నీళ్ళు', 540, 790, null, null, '#fff', pk(t, 1.23), 58); }, items: [sayT('బంగారం కరిగిపోతుంది!', 0, 5.5, 0.43, '#1f9d4d')] });
}

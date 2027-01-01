// The highest railway bridge in the world!
import { Wd, archT, art, at, boom, cir, deckT, flatT, pk, poly, railT, rr, sayT, txtT } from './chenab.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.20 ding 1.20
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { at(g, 540, 820, 1, () => { cir(g, 0, 0, 290, '#3aa0ea', 20); poly(g, [[-200, -120], [-90, -220], [30, -190], [60, -90], [-30, -20], [-130, -30]], '#6fb75f', 9); poly(g, [[60, 30], [170, -10], [230, 80], [130, 210], [60, 150]], '#6fb75f', 9); poly(g, [[-190, 60], [-90, 50], [-60, 150], [-130, 200]], '#6fb75f', 9); }); at(g, 540, 620, .62 * pk(t, 0.20), () => { g.translate(-540, -760); archT(g); deckT(g); railT(g, 640, 546, .5, { n: 2, m: 'h' }); }); for (let i = 0; i < 10; i++) { const a = i * .628 + t; cir(g, 540 + Math.cos(a) * 420, 790 + Math.sin(a) * 400, 17, ['#e01b1b', '#fff', '#1f9d4d', '#8338ec'][i % 4], 7); } at(g, 540, 1060, pk(t, 1.10), () => { rr(g, -180, -66, 360, 132, 50, '#e01b1b', INK, 15); txtT(g, 'నంబర్ 1', 0, 6, 78, '#fff'); }); }, items: [sayT('ప్రపంచంలోనే ఎత్తైనది!', 0, 5.5, 0.20, '#e01b1b')], shake: [0.25] });
}

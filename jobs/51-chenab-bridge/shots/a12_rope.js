// Step one, the rope: tall towers on both sides, thick steel ropes between.
import { Wd, art, at, ez, gorgeT, lerp, pk, ropeT, sayT, tagT } from './chenab.js';
export async function build({ dur = 6.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 rush 3.43 rush 5.23
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { const k = t < 3.43 ? 0 : lerp(0, .5, ez((t - 3.33) / .8)) + lerp(0, .5, ez((t - 5.03) / 1)); if (t < 3.33) { const q = pk(t, 1.03); at(g, 540, 820, q, () => { for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(0, -60 + i * 44, 200, 70, 0, 0, 7); g.lineWidth = 50; g.strokeStyle = INK; g.stroke(); g.lineWidth = 30; g.strokeStyle = '#c9d2da'; g.stroke(); } }); } ropeT(g, k); tagT(g, 'టవర్', 200, 700, 80, 480, '#fff', pk(t, 3.83), 62); tagT(g, 'టవర్', 880, 700, 1000, 480, '#fff', pk(t, 3.93), 62); tagT(g, 'ఉక్కు తాడు', 540, 530, 540, 356, '#ffd23c', pk(t, 5.73), 66); }, items: [sayT('1. తాడు కట్టడం', 0, 5.5, 0.33, '#e01b1b')] });
}

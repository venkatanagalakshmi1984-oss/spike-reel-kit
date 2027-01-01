// Like a big puzzle.
import { Wd, art, cir, ez, flatT, lerp, pk, rr, sayT, tickT } from './statue.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 ding 0.93
  return art(stage, dur, { bg: g => flatT(g, '#e9dcff', '#8a63d2'), fg: (g, t) => { const q = ez((t - 0.33) / .4); const P = (x, y, c) => { rr(g, x - 130, y - 130, 260, 260, 14, c, INK, 16); }; for (const [i, x, y, c] of [[0, 400, 620, '#a9733c'], [1, 670, 620, '#c99557'], [2, 400, 890, '#b57d44']]) { P(x, y, c); } cir(g, 538, 620, 44, '#a9733c', 14); g.fillStyle = '#a9733c'; g.fillRect(486, 590, 32, 60); cir(g, 400, 758, 44, '#a9733c', 14); g.fillStyle = '#a9733c'; g.fillRect(370, 706, 60, 32); const X = lerp(900, 670, q), Y = lerp(1120, 890, q); P(X, Y, '#9d6a36'); cir(g, X, Y - 132, 44, '#9d6a36', 14); g.fillStyle = '#9d6a36'; g.fillRect(X - 30, Y - 120, 60, 34); cir(g, X - 132, Y, 44, '#9d6a36', 14); g.fillRect(X - 120, Y - 30, 34, 60); tickT(g, 870, 560, 90, pk(t, 0.93)); }, items: [sayT('పెద్ద పజిల్ లాగా!', 0, 5.5, 0.13, '#8338ec')] });
}

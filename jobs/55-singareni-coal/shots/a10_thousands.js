// ...thousands of people go there every day and bring coal!
import { Wd, art, at, ez, flatT, h1, hatT, headD, lerp, pk, rr, sayT, wagT } from './coal.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.10 rush 2.10 ding 2.60
  return art(stage, dur, { bg: g => flatT(g, '#fff0b8', '#e8963a'), fg: (g, t) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const k = pk(t, -0.05 + r * .12 + h1(r * 6 + c) * .25), X = 90 + c * 190 - (r % 2) * 50, Y = 430 + r * 190 + Math.sin(t * 7 + r * 2 + c) * 10; at(g, X, Y, k, () => { rr(g, -74, 60, 148, 190, 50, ['#ff8a1a', '#2f7fd0', '#1f9d4d'][(r + c) % 3], INK, 11); headD(g, 0, 0, 72, 'guy', 'h'); hatT(g, 0, 0, 72); }); } if (t > 1.90) wagT(g, lerp(-350, 540, ez((t - 2.00) / .7)), 1235, 1.25, t < 2.70 ? t : 2.70); }, items: [sayT('రోజూ వేల మంది!', 0, 5.5, 0.06, '#2f7fd0', { hide: 2.10 }), sayT('బొగ్గు తెస్తారు!', 0, 5.5, 2.16, '#1f9d4d')] });
}

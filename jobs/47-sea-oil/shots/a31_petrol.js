// The same oil is cleaned and becomes petrol in your bike.
import { Wd, arrT, art, at, dropT, ez, flatT, line, pk, ridT, rr, sayT, txtT } from './seaoil.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.40 rush 1.10 ding 1.70
  return art(stage, dur, { bg: g => flatT(g, '#fff0c8', '#f0a63c'), fg: (g, t) => { dropT(g, 200, 520, 84, '#2a1d14', 'h', 12); arrT(g, 320, 520, 450, 520, '#e01b1b', 30, ez((t - 0.30) / .4)); at(g, 590, 560, pk(t, 0.40), () => { for (const [X, h] of [[-80, 190], [0, 260], [80, 160]]) { rr(g, X - 34, 90 - h, 68, h, 8, '#c9d2da', INK, 12); line(g, [[X - 30, 90 - h + 46], [X + 30, 90 - h + 46]], '#e01b1b', 12); } line(g, [[-130, 92], [130, 92]], INK, 14); }); txtT(g, 'శుభ్రం', 590, 720, 60, INK); arrT(g, 730, 520, 850, 520, '#e01b1b', 30, ez((t - 0.80) / .4)); dropT(g, 950, 520, 84 * pk(t, 1.00) + .01, '#f5b81c', 'h', 12); if (t > 1.50) txtT(g, 'పెట్రోల్', 930, 690, 60, INK); ridT(g, 540, 1210, .85 * pk(t, 1.15), 'guy', 'h', { spin: t * 9 }); }, items: [sayT('మీ బండిలో పెట్రోల్!', 0, 5.5, 1.00, '#1f9d4d')] });
}

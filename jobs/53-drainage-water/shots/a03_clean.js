// How does dirty water become clear again?
import { Wd, arrT, art, at, ez, faceT, flatT, pk, poly, qT, sayT, txtT } from './drain.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.30 pop 1.70 pop 2.20
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { for (const [x, c, a, s] of [[270, '#8f8b4a', 0.10, 'మురికి'], [810, '#8fd6fb', 1.50, 'తేట']]) at(g, x, 800, pk(t, a), () => { poly(g, [[-140, -230], [140, -230], [110, 220], [-110, 220]], 'rgba(255,255,255,.6)', 0); poly(g, [[-131, -110], [131, -110], [110, 220], [-110, 220]], c, 0); poly(g, [[-140, -230], [140, -230], [110, 220], [-110, 220]], null, 18); faceT(g, 0, 50, 80, c === '#8f8b4a' ? 's' : 'h'); txtT(g, s, 0, 310, 82, INK); }); arrT(g, 430, 800, 650, 800, '#ffd23c', 46, ez((t - 1.10) / .4)); qT(g, 540, 600, 84, pk(t, 2.10) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('మళ్ళీ తేటగా ఎలా?', 0, 5.5, 1.20, '#8338ec')] });
}

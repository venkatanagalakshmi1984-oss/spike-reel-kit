// They found a layer of soft stone like chalk.
import { Wd, art, at, faceT, flatT, h1, pk, poly, rr, sayT, tagT, txtT } from './utrain.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.67 ding 2.57
  return art(stage, dur, { bg: g => flatT(g, '#e3f3da', '#5d9a63'), fg: (g, t) => { at(g, 300, 820, 1, () => { for (let i = 0; i < 3; i++) at(g, -60 + i * 90, i * 26 - 20, pk(t, 0.17 + i * .14), () => { rr(g, -34, -230, 68, 330, 26, ['#fff', '#ffd6e0', '#d6ecff'][i], INK, 14); }, -.25 + i * .2); }); txtT(g, '=', 560, 800, 190 * Math.max(.01, pk(t, 0.97)), INK); at(g, 810, 820, pk(t, 1.57), () => { poly(g, [[-190, 130], [-220, -30], [-120, -150], [80, -170], [200, -60], [190, 120]], '#f1ecd9', 18); for (let i = 0; i < 12; i++) rr(g, -150 + h1(i) * 250, -100 + h1(i + 4) * 190, 46, 10, 5, '#cfc39c'); faceT(g, 0, 0, 90, 'h'); }); tagT(g, 'సుద్ద', 300, 1060, null, null, '#fff', pk(t, 0.57), 70); tagT(g, 'మెత్తటి రాయి', 800, 1060, null, null, '#fff', pk(t, 1.97), 64); }, items: [sayT('సుద్ద లాంటి మెత్తటి రాయి', 0, 5.5, 0.97, '#1f9d4d')] });
}

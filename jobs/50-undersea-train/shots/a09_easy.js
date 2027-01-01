// Easy to dig, and little water leaks.
import { Wd, art, at, dropT, faceT, flatT, pk, poly, rr, sayT, tagT, tickT } from './utrain.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 ding 0.63 ding 1.93
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { at(g, 300, 780, pk(t, 0.09), () => { poly(g, [[-190, 130], [-220, -30], [-120, -150], [80, -170], [200, -60], [190, 120]], '#f1ecd9', 18); faceT(g, 0, 10, 80, 'h'); at(g, 120, -170, 1, () => { rr(g, -16, -20, 32, 220, 8, '#b5793f', INK, 11); poly(g, [[-130, -10], [0, -56, 130, -10], [90, -30], [-90, -30]], '#59636b', 13); }, .5 + Math.sin(t * 9) * .3); }); at(g, 790, 780, pk(t, 1.03), () => { dropT(g, 0, 0, 120, '#3aa0ea', 's'); }); tagT(g, 'తవ్వడం సులువు', 290, 1030, null, null, '#fff', pk(t, 0.43), 56); tagT(g, 'నీళ్ళు తక్కువ', 800, 1030, null, null, '#fff', pk(t, 1.53), 56); tickT(g, 420, 620, 80, pk(t, 0.63)); tickT(g, 930, 620, 80, pk(t, 1.93)); }, items: [sayT('ఎందుకు మంచిది?', 0, 5.5, 0.13, '#2f7fd0')] });
}

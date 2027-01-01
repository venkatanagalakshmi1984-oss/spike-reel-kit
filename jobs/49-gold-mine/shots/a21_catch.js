// Step five: how do they catch the dissolved gold again?
import { Wd, art, cir, flatT, h1, personD, pk, qT, sayT, tubT } from './mine.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 pop 2.83
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { tubT(g, 400, 1160, 560, 560, .78, '#d9c04a', t, () => { for (let i = 0; i < 50; i++) { const q = (h1(i) + t * .25) % 1; cir(g, 140 + h1(i + 2) * 520, 740 + q * 400, 6, '#fff0a8', 2); } }); personD(g, 850, 1220, 560, 'guy', 'o', 'open'); qT(g, 850, 500, 110, pk(t, 2.73) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('5. పట్టుకోవడం', 0, 5.5, 0.33, '#e01b1b', { hide: 2.43 }), sayT('మళ్ళీ ఎలా?', 0, 5.5, 2.47, '#8338ec')] });
}

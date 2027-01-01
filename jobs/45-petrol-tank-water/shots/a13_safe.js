// So even if there is a little water it does not come into your bike.
import { Wd, art, bikeT, bunkW, curvT, look, pk, sayT, tagT, tickT } from './fuel.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77 ding 2.67
  return art(stage, dur, { fg: (g, t) => look(g, 480, 700, .98, () => { bunkW(g, t, { lv: .8, wt: 40, suck: '#ffb31a' }); bikeT(g, 560, 552, .72, { c: '#2f7fd0', m: 'h' }); curvT(g, [[372, 420], [430, 300, 560, 338]], '#3a4048', 14, 10); tagT(g, 'కొంచెం నీళ్ళు', 640, 1020, 640, 1128, '#2f7fd0', pk(t, 0.77), 54); tickT(g, 800, 400, 110, pk(t, 2.67)); }), items: [sayT('మీ బండిలోకి రావు!', 0, 5.5, 2.07, '#1f9d4d')] });
}

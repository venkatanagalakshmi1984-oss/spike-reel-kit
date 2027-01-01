// Instead of petrol, water goes into the bike.
import { Wd, art, bikeT, bunkW, curvT, dropT, lerp, look, pk, sayT, tagT } from './fuel.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.13 pop 1.03
  return art(stage, dur, { fg: (g, t) => look(g, 480, 700, .98, () => { bunkW(g, t, { lv: .85, mx: 120, suck: '#2f8fd6' }); bikeT(g, 560, 552, .72, { c: '#2f7fd0', m: 's' }); curvT(g, [[372, 420], [430, 300, 560, 338]], '#3a4048', 14, 10); for (let i = 0; i < 4; i++) { const q = (t * .9 + i / 4) % 1; dropT(g, lerp(372, 556, q), 420 - Math.sin(q * 2.2) * 110, 15, '#3aa0ea', null, 5); } tagT(g, 'నీళ్ళు!', 800, 400, 590, 345, '#2f7fd0', pk(t, 1.05), 72); }), items: [sayT('పెట్రోల్ బదులు నీళ్ళు!', 0, 5.5, 0.13, '#e01b1b')] });
}

// Step one: two big concrete pillars inside.
import { Wd, art, at, baseT, boom, coreT, ez, landT, line, pk, sayT, tagT } from './statue.js';
export async function build({ dur = 3.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 rush 1.77 boom 3.17
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const k = ez((t - 1.37) / 1.8); at(g, 540, 1190, .88, () => { baseT(g); g.setLineDash([26, 22]); g.globalAlpha = .6; for (const s of [-1, 1]) line(g, [[s * 106, 0], [s * 114, -200], [s * 134, -398], [s * 176, -418], [s * 194, -560], [s * 188, -740], [s * 150, -822], [s * 44, -856]], '#fff', 10); g.setLineDash([]); g.globalAlpha = 1; if (k > .01) coreT(g, k); }); tagT(g, 'కాంక్రీట్', 870, 800, 620, 800, '#4a4f57', pk(t, 2.35), 62); }, items: [sayT('1. రెండు పెద్ద స్తంభాలు', 0, 5.5, 0.27, '#e01b1b')], shake: [3.17] });
}

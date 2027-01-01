// The layer at the bottom grows.
import { Wd, arrT, art, bunkW, ez, look, sayT } from './fuel.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.50 whoosh 0.90
  return art(stage, dur, { fg: (g, t) => look(g, 480, 980, 1.4, () => { bunkW(g, t, { lv: .88, mx: 50 + 26 * ez((t - 0.50) / 1.4), suck: '#ffb31a' }); arrT(g, 620, 1120, 620, 980, '#e01b1b', 30, ez((t - 0.90) / .5)); arrT(g, 760, 1120, 760, 980, '#e01b1b', 30, ez((t - 1.10) / .5)); }), items: [sayT('అడుగున పొర పెద్దది అవుతుంది', 0, 5.5, 0.40, '#8338ec')] });
}

// If the hole meets a crack: water.
import { Wd, art, boreW, ez, lerp, look, pk, sayT, tickT } from './bore.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.07 ding 0.87
  return art(stage, dur, { fg: (g, t) => look(g, 600, 1640, 1.15, () => { const y = lerp(1480, 1790, ez((t - 0.01) / .8)); boreW(g, t, { hole: y, tool: y, hit: 1, fill: t > 0.82 ? lerp(1780, 1560, ez((t - 0.82) / .6)) : 0 }); tickT(g, 850, 1480, 90, pk(t, 0.87)); }), items: [sayT('పగులు తగిలితే నీళ్ళు!', 0, 5.5, 0.07, '#1f9d4d')] });
}

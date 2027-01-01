// Step one: they dig the soft soil on top.
import { Wd, art, boreW, clamp01, lerp, look, pk, rig, sayT, tagT } from './bore.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.20 rush 1.10
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 30, .95, () => { const y = lerp(40, 400, clamp01((t - 1.00) / 2.2)); boreW(g, t, { hole: y, tool: y, hit: 1, rig: 1, up: t > 1.10 ? '#a5713d' : 0 }); tagT(g, 'మెత్తటి మట్టి', 850, 220, null, null, '#fff', pk(t, 1.75), 58); }); }, items: [sayT('1. మట్టి తవ్వడం', 0, 5.5, 0.20, '#e01b1b')] });
}

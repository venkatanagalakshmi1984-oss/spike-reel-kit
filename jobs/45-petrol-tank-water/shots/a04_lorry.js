// The petrol brought by the lorry goes down into it.
import { Wd, art, bunkW, clamp01, curvT, ez, lerp, look, lorryT, sayT } from './fuel.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.07 rush 0.77
  return art(stage, dur, { fg: (g, t) => look(g, 600, 780, 1.0, () => { const k = clamp01((t - 0.87) / 1.6); bunkW(g, t, { lv: .25 + .5 * k, open: 1, in: () => { if (t > 0.77) { g.fillStyle = '#ffb31a'; g.fillRect(782, 780, 36, 400); } } }); if (t > 0.77) { g.fillStyle = '#ffb31a'; g.fillRect(784, 560, 32, 260); } const x = lerp(1500, 840, ez((t - -0.01) / .8)); lorryT(g, x, 552, .82, t); if (t > 0.72) curvT(g, [[x - 180, 500], [x - 230, 600, x - 90, 470], [800, 440, 800, 560]], '#3a4048', 20, 14); }), items: [sayT('లారీ తెచ్చిన పెట్రోల్', 0, 5.5, 0.07, '#1f9d4d')] });
}

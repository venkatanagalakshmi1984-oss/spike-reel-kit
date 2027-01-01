// So water always goes down to the bottom.
import { Wd, arrT, art, bunkW, clamp01, dropT, ez, lerp, look, pk, sayT, tagT } from './fuel.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.46 whoosh 1.60
  return art(stage, dur, { fg: (g, t) => look(g, 540, 940, 1.28, () => { const k = ez((t - 1.60) / 1); bunkW(g, t, { lv: .85, wt: 18 + 42 * k, no: 1, in: () => { for (let i = 0; i < 7; i++) { const q = clamp01((t - 0.10 - i * .18) / 1.5); if (q < 1) dropT(g, 230 + i * 104, lerp(830, 1120, q * q), 24, '#3aa0ea', 'h', 5); } } }); tagT(g, 'పెట్రోల్ పైన', 540, 930, null, null, '#fff', pk(t, 1.60), 60); tagT(g, 'నీళ్ళు అడుగున', 540, 1240, 540, 1124, '#2f7fd0', pk(t, 1.70), 60); arrT(g, 860, 860, 860, 1070, '#e01b1b', 30, ez((t - 1.00) / .5)); }), items: [sayT('నీళ్ళు అడుగుకే వెళ్తాయి', 0, 5.5, 0.98, '#2f7fd0')] });
}

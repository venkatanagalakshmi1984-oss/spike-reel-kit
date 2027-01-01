// Rain falls on the petrol pump and runs into the tank below: what happens then?
import { Wd, art, boom, bunkW, clamp01, ez, fallT, lerp, look, pk, qT, rainT, sayT, tagT } from './fuel.js';
export async function build({ dur = 4.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.10 boom 3.30
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(520, 800, ez((t - 1.10) / 1.2)), 1.0, () => { bunkW(g, t, { rain: 1, lv: .62, lid: 'broken', wt: 20 + 30 * clamp01((t - 2.20) / 2) }); rainT(g, t, -300, 552, 90, -100, 1180); fallT(g, t, 800, 580, 1090, 5, 20); tagT(g, 'వాన నీళ్ళు', 560, 690, 785, 690, '#2f7fd0', pk(t, 2.22)); qT(g, 540, 960, 100, pk(t, 3.24)); }), items: [sayT('ట్యాంక్‌లోకి నీళ్ళు వెళ్తే?', 0, 5.5, 0.30, '#e01b1b')], shake: [3.30] });
}

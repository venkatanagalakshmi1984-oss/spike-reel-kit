// They dip it into the tank.
import { Wd, art, bunkW, ez, lerp, look, personD, sayT, stickT } from './fuel.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.10 rush 0.60
  return art(stage, dur, { fg: (g, t) => look(g, 620, 715, .95, () => { bunkW(g, t, { lv: .75, wt: 90, open: 1 }); const y = lerp(560, 1136, ez((t - 0.05) / .9)); stickT(g, 800, y, 860, 250, t > 1.00 ? 90 : 0); personD(g, 960, 556, 330, 'guy', 'h', 'hold', { body: '#e63946' }); }), items: [sayT('ట్యాంక్‌లో ముంచుతారు', 0, 5.5, 0.08, '#2f7fd0')] });
}

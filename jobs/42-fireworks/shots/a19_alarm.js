// It is the rocket's alarm!
import { Wd, art, clocK, flatT, sayT } from './fire.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.13 ding 1.33 ding 1.63
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { clocK(g, 540, 800, 1.5, t, t > 1.13); }, items: [sayT('అది రాకెట్‌కి అలారం!', 0, 5.5, 0.33, '#e01b1b')] });
}

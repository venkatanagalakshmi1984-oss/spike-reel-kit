// Red, green, blue!
import { Wd, art, boom, bursT, nightT, sayT } from './fire.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.17 boom 0.72 boom 1.27
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { bursT(g, 300, 540, 250, t - 0.13, '#ff3b3b'); bursT(g, 780, 620, 250, t - 0.67, '#4be05a'); bursT(g, 500, 890, 250, t - 1.21, '#4aa3ff'); }, items: [sayT('ఎరుపు, పచ్చ, నీలం!', 0, 5.5, 0.17, '#8338ec')], shake: [0.17, 0.72, 1.27] });
}

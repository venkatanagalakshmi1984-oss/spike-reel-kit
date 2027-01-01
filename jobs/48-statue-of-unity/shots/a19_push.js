// At such a height the wind pushes very hard.
import { Wd, arrT, art, boom, ez, landT, pk, sayT, statT, tagT, windT } from './statue.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.17 boom 1.87
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { statT(g, 720, 1190, .88, { r: .012 + Math.sin(t * 6) * .01 }); windT(g, t, .8, 420, 1080, 7, -200, 560); for (let i = 0; i < 5; i++) { const y = 420 + i * 165, L = 430 - i * 84; arrT(g, 560 - L - 20, y, 540, y, i < 2 ? '#e01b1b' : '#ffd23c', 42 - i * 6, ez((t - 0.77 - i * .1) / .5)); } tagT(g, 'పైన ఎక్కువ', 250, 530, null, null, '#fff', pk(t, 1.37), 54); tagT(g, 'కింద తక్కువ', 260, 1110, null, null, '#fff', pk(t, 1.67), 50); }, items: [sayT('ఎత్తులో గాలి గట్టిది!', 0, 5.5, 0.47, '#e01b1b')] });
}

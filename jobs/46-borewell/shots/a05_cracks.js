// Water hides in the cracks of the rock.
import { Wd, art, boreW, dropT, look, pk, sayT, tagT } from './bore.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.73 pop 1.63 pop 1.93
  return art(stage, dur, { fg: (g, t) => look(g, 540, 1780, 1.02, () => { boreW(g, t, {}); for (const [x, y, a] of [[930, 1690, 1.53], [800, 1745, 1.63], [290, 1800, 1.73], [400, 1846, 1.83], [750, 1600, 1.93], [170, 1862, 2.03]]) dropT(g, x, y - 6 + Math.sin(t * 7 + x) * 5, 36 * pk(t, a) + .01, '#8fd6fb', 'h', 6); tagT(g, 'రాయి', 540, 1540, null, null, '#4a4f57', pk(t, 0.13), 64); tagT(g, 'పగులు', 560, 2000, 395, 1856, '#fff', pk(t, 0.78), 62); }), items: [sayT('పగుళ్ళలో దాక్కుంటాయి', 0, 5.5, 1.60, '#2f7fd0')] });
}

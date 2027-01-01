// Oil sits in the tiny holes of the rock.
import { Wd, art, ez, look, pk, poreT, sayT, tagT } from './seaoil.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.20 rush 0.90
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 760, 1.05 + .05 * t, () => poreT(g, ez((t - 0.40) / 1.1), t)); tagT(g, 'రాయి', 250, 430, null, null, '#8a6a44', pk(t, 0.10), 66); tagT(g, 'ఆయిల్', 780, 1090, null, null, '#1c1612', pk(t, 1.22), 62); }, items: [sayT('రాయి రంధ్రాల్లో ఆయిల్', 0, 5.5, 0.45, '#e01b1b')] });
}

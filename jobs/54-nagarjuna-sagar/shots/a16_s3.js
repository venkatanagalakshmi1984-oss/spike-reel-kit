// Secret three: foundation.
import { Wd, art, boom, ez, lerp, look, pk, sayT, sideT, tagT } from './sagar.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 boom 1.73
  return art(stage, dur, { fg: (g, t) => { look(g, 640, lerp(760, 1080, ez((t - 0.73) / .8)), lerp(1, 1.3, ez((t - 0.73) / .8)), () => sideT(g, t, { m: 'h' }), 760); tagT(g, 'పునాది', 560, 1060, 560, 850, '#ffd23c', pk(t, 1.63), 84); }, items: [sayT('రహస్యం 3: పునాది!', 0, 5.5, 0.33, '#e01b1b')] });
}

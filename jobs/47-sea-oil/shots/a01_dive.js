// In mid sea, how is oil taken from under the water?
import { Wd, art, dropT, ez, lerp, look, pk, qT, rig, sayT, seaW } from './seaoil.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.50 pop 2.30 pop 3.00
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(-60, 1960, ez((t - 0.40) / 2.5)), .95, () => { seaW(g, t, { rig: 1, riser: 900, hole: 2120, up: 950 }); dropT(g, 540, 2070, 50 * pk(t, 2.30) + .01, '#3a2a1e', 'h', 7); qT(g, 250, 1700, 120, pk(t, 2.60)); }), items: [sayT('సముద్రం కింద ఆయిల్!', 0, 5.5, 0.30, '#e01b1b')] });
}

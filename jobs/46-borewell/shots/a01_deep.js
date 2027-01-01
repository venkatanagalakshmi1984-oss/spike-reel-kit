// Down 500 feet: how does the water come up?
import { Wd, art, boreW, dropT, ez, lerp, look, pk, qT, rig, rulT, sayT } from './bore.js';
export async function build({ dur = 3.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.40 pop 2.70 pop 3.00
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(-60, 1560, ez((t - 0.30) / 2.6)), 1.0, () => { boreW(g, t, { hole: 1790, cas: 424, rig: 1, fill: 1690 }); rulT(g, 670); dropT(g, 540, 1745, 34, '#8fd6fb', 'h', 6); qT(g, 300, 1480, 110, pk(t, 3.00)); }), items: [sayT('500 అడుగుల కింద నీళ్ళు!', 0, 5.5, 0.30, '#e01b1b')] });
}

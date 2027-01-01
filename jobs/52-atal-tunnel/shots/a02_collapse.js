// How did they dig without the mountain falling?
import { Wd, art, at, boom, boulT, faceT, h1, mountT, pk, qT, sayT, snowT } from './atal.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.50 pop 1.40
  return art(stage, dur, { bg: g => mountT(g, { tun: .7 }), fg: (g, t) => { faceT(g, 540, 800, 120, t > 1.30 ? 'a' : '-'); for (let i = 0; i < 9; i++) { const q = (h1(i) + t * .9) % 1; if (t > 0.40) at(g, 260 + h1(i + 4) * 560, 1030 + q * 110, .07 + h1(i) * .05, () => boulT(g, 0, 0, 1), i + t); } snowT(g, t, 26); qT(g, 880, 480, 110, pk(t, 1.40)); }, items: [sayT('కొండ కూలిపోదా?', 0, 5.5, 0.50, '#e01b1b')], shake: [0.55] });
}

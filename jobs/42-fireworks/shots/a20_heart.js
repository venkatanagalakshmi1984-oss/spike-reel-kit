// Then how does the heart shape come?
import { SHP, Wd, art, cir, nightT, pk, qT, sayT } from './fire.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.57 pop 1.37
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { const q = pk(t, 0.47); SHP.heart(34).forEach(([a, b], i) => cir(g, 540 + a * 330 * q, 740 + b * 320 * q, 21 + 4 * Math.sin(t * 12 + i), '#ff4d6d', 0)); qT(g, 540, 730, 130, pk(t, 1.27) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('హార్ట్ ఆకారం ఎలా?', 0, 5.5, 0.47, '#e01b1b')] });
}

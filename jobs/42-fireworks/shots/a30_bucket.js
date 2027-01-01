// Keep a bucket of water beside you!
import { Wd, art, buckT, cir, h1, nightT, pk, sayT } from './fire.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77 rush 1.17
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { buckT(g, 540, 1180, 1.7 * pk(t, 0.57)); if (t > 0.97) for (let i = 0; i < 10; i++) { const q = (h1(i) + t * 1.2) % 1; cir(g, 540 + (h1(i + 2) - .5) * 420 * q, 820 - Math.sin(q * 3.1) * 150, 15, '#8fd6fb', 6); } }, items: [sayT('పక్కన నీళ్ళ బకెట్!', 0, 5.5, 0.67, '#2f7fd0')] });
}

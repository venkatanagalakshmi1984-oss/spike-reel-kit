// Step three: drilling.
import { Wd, art, cir, clamp01, ez, h1, lerp, look, rig, sayT, seaW } from './seaoil.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 rush 1.07
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(880, 1060, ez((t - 0.87) / 1)), 1.15, () => { const y = lerp(930, 1260, clamp01((t - 0.77) / 1.3)); seaW(g, t, { rig: 1, riser: 905, hole: y, rod: y }); for (let i = 0; i < 12; i++) { const q = (h1(i) + t * 2) % 1; if (t > 0.87) cir(g, 540 + (h1(i + 3) - .5) * 90, y - q * 70, 9, '#d8b06a', 4); } }), items: [sayT('3. తవ్వడం', 0, 5.5, 0.27, '#e01b1b')] });
}

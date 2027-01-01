// Drops form inside the tank too.
import { Wd, art, bunkW, dropT, h1, look, sayT } from './fuel.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.13 rush 0.63
  return art(stage, dur, { fg: (g, t) => look(g, 540, 940, 1.28, () => { bunkW(g, t, { lv: .35, in: () => { for (let i = 0; i < 9; i++) { const x = 200 + i * 86, q = (t * .7 + h1(i)) % 1; dropT(g, x, 832 + (q > .55 ? (q - .55) / .45 * 260 : 0), 10 + 10 * Math.min(1, q * 1.8), '#3aa0ea', null, 5); } } }); }), items: [sayT('ట్యాంక్ లోపల కూడా అంతే!', 0, 5.5, 0.09, '#1f9d4d')] });
}

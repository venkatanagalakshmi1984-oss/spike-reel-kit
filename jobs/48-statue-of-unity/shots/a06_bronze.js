// What we see is bronze.
import { Wd, art, landT, lerp, look, pk, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 1.17
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 520, 1.9, () => { landT(g); statT(g, 540, 1190, .88); }); const q = ((t - 0.37) * .9); if (q > 0 && q < 1.4) { g.save(); g.translate(lerp(-200, 1250, q / 1.2), 700); g.rotate(.35); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-50, -900, 100, 1800); g.fillRect(80, -900, 34, 1800); g.restore(); } tagT(g, 'కంచు', 870, 1120, 690, 960, '#8a6a44', pk(t, 1.11), 76); }, items: [sayT('పైకి కనిపించేది కంచు', 0, 5.5, 0.47, '#8a6a44')] });
}

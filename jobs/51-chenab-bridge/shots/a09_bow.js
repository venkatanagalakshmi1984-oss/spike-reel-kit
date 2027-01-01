// So they built an arch, like a bow.
import { Wd, archT, art, bowT, ez, gorgeT, lerp, pk, sayT } from './chenab.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.87 whoosh 1.47 ding 1.97
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { const k = ez((t - 1.37) / .5); bowT(g, 540, lerp(640, 420, k), lerp(1.1, .55, k) * pk(t, 0.57)); archT(g, k, k); }, items: [sayT('విల్లు లాంటి వంపు!', 0, 5.5, 0.77, '#1f9d4d')] });
}

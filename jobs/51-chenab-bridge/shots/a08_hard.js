// It is very hard to put up a pillar there.
import { Wd, art, at, boom, clamp01, dropT, ez, faceT, gorgeT, h1, rr, sayT } from './chenab.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.50 boom 1.30
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { const k = ez((t - 0.30) / .8), w = t > 1.10 ? clamp01((t - 1.10) / .7) : 0; at(g, 540, 1236, 1, () => { rr(g, -60, -600 * k - 1, 120, 600 * k + 1, 6, '#b9c2ca', INK, 16); if (k > .8) faceT(g, 0, -500, 60, w ? 'o' : '-'); }, w * w * .9 + Math.sin(t * 20) * .01); if (w > .2) for (let i = 0; i < 8; i++) dropT(g, 420 + i * 40, 1190 - Math.sin(w * 3) * 140 * h1(i), 26); }, items: [sayT('స్తంభం చాలా కష్టం!', 0, 5.5, 0.80, '#e01b1b')], shake: [1.70] });
}

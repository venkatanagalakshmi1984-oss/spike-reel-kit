// ...the arch sends that weight to the hills on both sides!
import { AX, AY, Wd, archT, arrT, art, boom, cir, deckT, ez, gorgeT, pk, railT, sayT, tagT } from './chenab.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 1.40 boom 2.20 ding 2.70
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { archT(g, 1, 1, '#c2410c', .35 + .3 * Math.sin(t * 8)); deckT(g); railT(g, 610, 546, .5, { n: 2, m: 'h' }); for (let i = 0; i < 4; i++) { const q = ((t * .55 + i / 4) % 1); for (const s of [0, 1]) { const u = .5 - .46 * q, U = s ? 1 - u : u; if (t > 0.30) cir(g, AX(U), AY(U) + 8, 24, '#ffe14a', 9, '#e01b1b'); } } const k = ez((t - 1.50) / .4); arrT(g, 250, 1010, 90, 1130, '#e01b1b', 46, k); arrT(g, 830, 1010, 990, 1130, '#e01b1b', 46, k); tagT(g, 'కొండ', 190, 800, null, null, '#fff', pk(t, 2.10), 64); tagT(g, 'కొండ', 890, 800, null, null, '#fff', pk(t, 2.20), 64); }, items: [sayT('బరువు కొండల మీదకి!', 0, 5.5, 1.20, '#1f9d4d')] });
}

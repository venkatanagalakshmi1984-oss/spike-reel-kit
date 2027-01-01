// When each metal burns, a different colour comes.
import { Wd, art, at, clamp01, flamT, nightT, poly, rr, sayT } from './fire.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.53 pop 1.43
  return art(stage, dur, { bg: g => nightT(g, { town: 0 }), fg: (g, t) => { const C = [['#4aa3ff', '#d6ecff'], ['#ff3b3b', '#ffc2b0'], ['#4be05a', '#d6ffd0'], ['#ffd23c', '#fff6c0']]; const j = Math.min(3, Math.floor(clamp01((t - 0.43) / 1.5) * 4)); flamT(g, 540, 1030, 2.3, t, ...C[j]); rr(g, 330, 1030, 420, 110, 18, '#59636b', INK, 18); at(g, 540, 1010, 1, () => poly(g, [[-90, 40], [-60, -40], [20, -60], [90, 0], [70, 44]], '#b9c2ca', 15)); }, items: [sayT('ఒక్కో లోహం, ఒక్కో రంగు!', 0, 5.5, 0.33, '#e01b1b')] });
}

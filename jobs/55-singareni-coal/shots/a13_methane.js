// Methane comes out of the coal.
import { FY, Wd, art, coalT, coalW, gasT, h1, layT, lerp, line, pk, sayT, tagT } from './coal.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.27 pop 0.87
  return art(stage, dur, { bg: g => { layT(g, 0, -40, 1080, 420, 4, 0); coalW(g, 0, 420, 1080, FY, 3); layT(g, 0, FY, 1080, 1960, 5, 2); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, FY, 1080, 800); line(g, [[0, 420], [1080, 420]], INK, 16); line(g, [[0, FY], [1080, FY]], INK, 14); }, fg: (g, t) => { coalT(g, 300, 950, 190, 'z'); coalT(g, 760, 1010, 140, 'z'); for (let i = 0; i < 9; i++) { const q = (h1(i) + t * .55) % 1, X = (i % 2 ? 300 : 760) + Math.sin(q * 7 + i) * 90 + (h1(i + 3) - .5) * 200; gasT(g, X, lerp(900, 480, q), .16 + .34 * q, q > .45 ? 'j' : null); } tagT(g, 'మీథేన్', 560, 690, null, null, '#1f9d4d', pk(t, 0.79), 96); }, items: [sayT('బొగ్గు నుంచే వస్తుంది!', 0, 5.5, 0.17, '#8a6a44')] });
}

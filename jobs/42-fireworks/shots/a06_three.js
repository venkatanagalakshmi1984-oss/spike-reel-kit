// Strontium red, barium green, sodium yellow!
import { SHP, Wd, arrT, art, boom, cir, ez, line, nightT, pk, sayT, tagT } from './fire.js';
export async function build({ dur = 4.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.07 boom 2.17 boom 3.47
  return art(stage, dur, { bg: g => nightT(g, { town: 0 }), fg: (g, t) => { const R = [[0.17, 1.03, '#ff3b3b', 'స్ట్రాన్షియం', 430], [1.47, 2.07, '#4be05a', 'బేరియం', 750], [2.63, 3.37, '#ffd23c', 'సోడియం', 1070]]; for (const [a, b, c, s, y] of R) { tagT(g, s, 290, y, null, null, '#fff', pk(t, a), 74); arrT(g, 510, y, 640, y, '#fff', 26, ez((t - b + .1) / .2)); const q = pk(t, b); if (q > .01) SHP.ball(36).forEach(([x, z], i) => { line(g, [[830, y], [830 + x * 140 * q, y + z * 140 * q]], c, 7); cir(g, 830 + x * 140 * q, y + z * 140 * q, 12 + 3 * Math.sin(t * 14 + i), c, 0); }); } }, items: [sayT('ఏది ఏ రంగు?', 0, 5.5, 0.17, '#8338ec')] });
}

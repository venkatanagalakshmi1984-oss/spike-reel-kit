// Step one, a sieve: cloth, plastic and sticks stop right there.
import { Wd, arrT, art, boom, clamp01, ez, junkT, lerp, line, pk, plantB, sayT, tagT, tankT } from './drain.js';
export async function build({ dur = 5.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 pop 2.03 pop 2.73 pop 3.63 boom 4.23
  return art(stage, dur, { bg: g => plantB(g), fg: (g, t) => { tankT(g, 540, 1150, 900, 400, .72, '#8f8b4a', t, () => { g.fillStyle = 'rgba(58,160,234,.18)'; g.fillRect(600, 700, 500, 500); }); for (let i = 0; i < 5; i++) { const x = 560 + i * 0, y0 = 690; } for (let i = 0; i < 7; i++) { line(g, [[520 + i * 20, 660 + i * 4], [600 + i * 20, 1130]], INK, 20 - 6); line(g, [[520 + i * 20, 660 + i * 4], [600 + i * 20, 1130]], '#c9d2da', 7); } for (let i = 0; i < 7; i++) { const a = [1.83, 2.13, 2.63, 2.93, 3.53, 3.73, 3.93][i], k = clamp01((t - a + .5) / .8), y = 900 + (i * 53) % 190; if (k > 0) junkT(g, lerp(60, 470 - (i % 3) * 74 + (y - 900) * .18, k), y + Math.sin(t * 4 + i) * 6, .72, [1, 4, 0, 3, 2, 5, 1][i], i); } arrT(g, 760, 980, 900, 980, '#ffd23c', 36, ez((t - 4.43) / .4)); tagT(g, 'జల్లెడ', 690, 560, 560, 690, '#fff', pk(t, 1.13), 70); }, items: [sayT('1. జల్లెడ', 0, 5.5, 0.23, '#e01b1b', { hide: 4.03 }), sayT('చెత్త అక్కడే ఆగిపోతుంది!', 0, 5.5, 4.07, '#1f9d4d')] });
}

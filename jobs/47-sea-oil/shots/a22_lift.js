// Two: it brings the rock pieces up.
import { Wd, arrT, art, bitT, ez, h1, line, pk, poly, rockT, sayT, tagT } from './seaoil.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.23
  return art(stage, dur, { bg: g => rockT(g, 0, 0, 1080, 1920, '#8f8a86', '#4a4c53', 6), fg: (g, t) => { g.fillStyle = '#a8733f'; g.fillRect(270, -20, 540, 1160); for (const X of [270, 810]) line(g, [[X, -20], [X, 1140]], INK, 16); line(g, [[540, -40], [540, 700]], INK, 110); line(g, [[540, -40], [540, 700]], '#c9d2da', 78); bitT(g, 540, 1110, 2.9, t, 'h'); for (let i = 0; i < 22; i++) { const q = (h1(i) + t * .55) % 1, s = i % 2 ? 1 : -1, x = 540 + s * (s > 0 ? 130 + h1(i + 2) * 100 : 130 + h1(i + 2) * 100), y = 1090 - q * 1100, r = 15 + h1(i + 4) * 17; if (y > 760 && Math.abs(x - 540) < 205) continue; poly(g, [[x - r, y + r * .5], [x - r * .4, y - r], [x + r, y - r * .5], [x + r * .7, y + r]], '#c3c9ce', 8); } for (const X of [190, 890]) arrT(g, X, 1000, X, 640, '#1f9d4d', 40, ez((t - 0.53) / .5)); tagT(g, 'రాతి ముక్కలు', 540, 480, null, null, '#fff', pk(t, 0.13), 56); }, items: [sayT('2. ముక్కల్ని పైకి తెస్తుంది', 0, 5.5, 0.13, '#1f9d4d')] });
}

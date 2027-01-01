// Three: with its weight it holds down the pressure inside.
import { Wd, arrT, art, boom, ez, faceT, lerp, line, pk, rockT, rr, sayT, tagT } from './seaoil.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.23 boom 1.63 pop 2.33
  return art(stage, dur, { bg: g => rockT(g, 0, 0, 1080, 1920, '#8f8a86', '#4a4c53', 8), fg: (g, t) => { rr(g, 330, -40, 420, 1180, 0, '#17120e', INK, 18); const p = t > 1.43 ? ez((t - 1.43) / .4) : 0, Y = lerp(700, 880, p) + Math.sin(t * 16) * (1 - p * .7) * 12; g.fillStyle = '#a8733f'; g.fillRect(340, -30, 400, Y + 30); g.fillStyle = '#2a1d14'; g.fillRect(340, Y, 400, 1130 - Y); line(g, [[336, Y], [744, Y]], INK, 14); faceT(g, 540, 480, 100, p > .5 ? 'h' : 'a'); faceT(g, 540, Y + 130, 80, p > .5 ? 's' : 'a'); for (const X of [420, 660]) { arrT(g, X, 1110, X, Y + 24, '#e01b1b', 28, 1 - p * .5); arrT(g, X, 600, X, Y - 20, '#ffd23c', 36, p); } tagT(g, 'బురద బరువు', 245, 600, 350, 640, '#8a6a44', pk(t, 1.23), 50); tagT(g, 'లోపలి ఒత్తిడి', 850, 1040, 720, 1010, '#e01b1b', pk(t, 0.13), 50); }, items: [sayT('3. ఒత్తిడిని అణుస్తుంది', 0, 5.5, 0.13, '#e01b1b')], shake: [1.63] });
}

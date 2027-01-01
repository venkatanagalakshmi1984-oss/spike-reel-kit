// One: it cools the drill.
import { Wd, art, bitT, ez, line, poly, rockT, sayT } from './seaoil.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.43 ding 0.93
  return art(stage, dur, { bg: g => rockT(g, 0, 0, 1080, 1920, '#8f8a86', '#4a4c53', 3), fg: (g, t) => { const k = ez((t - 0.33) / .7); g.fillStyle = '#17120e'; g.fillRect(270, -20, 540, 1160); g.fillStyle = 'rgba(168,115,63,' + k + ')'; g.fillRect(276, -20, 528, 1156); for (const X of [270, 810]) line(g, [[X, -20], [X, 1140]], INK, 16); line(g, [[540, -40], [540, 700]], INK, 110); line(g, [[540, -40], [540, 700]], '#c9d2da', 78); bitT(g, 540, 1110, 2.9, t, k > .5 ? 'h' : 'a'); if (k < 1) { g.globalAlpha = 1 - k; for (let i = 0; i < 5; i++) { const X = 330 + i * 105; poly(g, [[X, 1000], [X + 50, 900, X, 820 + Math.sin(t * 20 + i) * 30], [X - 50, 900, X, 1000]], '#ff6a1a', 10); } g.globalAlpha = 1; } for (let i = 0; i < 8; i++) { const u = (i / 8 + t * .8) % 1; if (k > .1) { line(g, [[540, u * 620], [540, u * 620 + 46]], '#8a5a2e', 30); } } }, items: [sayT('1. చల్లబరుస్తుంది', 0, 5.5, 0.13, '#2f7fd0')] });
}

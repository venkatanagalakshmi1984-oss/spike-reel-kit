// Secret one: weight!
import { Wd, art, at, boom, ez, flatT, lerp, line, poly, sayT, txtT } from './sagar.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.30 boom 1.50
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { const k = ez((t - 1.30) / .22), y = lerp(300, 1180, k * k); at(g, 540, y, 1, () => { poly(g, [[-290, 0], [-210, -420], [210, -420], [290, 0]], '#59636b', 22); g.beginPath(); g.arc(0, -440, 90, Math.PI, 0); g.lineWidth = 60; g.strokeStyle = INK; g.stroke(); g.lineWidth = 30; g.strokeStyle = '#8b939b'; g.stroke(); txtT(g, 'బరువు', 0, -200, 150, '#fff', 400); }); if (k >= 1) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line(g, [[540 + s * (330 + i * 30), 1170 - i * 50], [540 + s * (400 + i * 30), 1130 - i * 70]], INK, 14); }, items: [sayT('రహస్యం 1: బరువు!', 0, 5.5, 0.30, '#e01b1b')], shake: [[1.50, .1]] });
}

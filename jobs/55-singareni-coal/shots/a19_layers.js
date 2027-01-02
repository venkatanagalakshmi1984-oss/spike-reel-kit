// Rock is made of layers upon layers.
import { Wd, art, ez, flatT, layT, lerp, rr, sayT, txtT } from './coal.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.83 pop 1.23
  return art(stage, dur, { bg: g => flatT(g, '#fff0cf', '#c98a4e'), fg: (g, t) => { for (let i = 0; i < 5; i++) { const q = ez((t - 0.13 - i * .24) / .3), X = lerp(i % 2 ? 1700 : -620, 540, q), Y = 1090 - i * 158; if (q <= 0) continue; g.save(); g.beginPath(); g.roundRect(X - 400, Y - 74, 800, 148, 24); g.clip(); layT(g, X - 400, Y - 74, X + 400, Y + 74, 1, 4 - i); g.restore(); rr(g, X - 400, Y - 74, 800, 148, 24, null, INK, 18); g.globalAlpha = .8; rr(g, X - 140, Y - 50, 280, 100, 40, '#fff'); g.globalAlpha = 1; txtT(g, 'పొర ' + (i + 1), X, Y + 4, 76, INK); } }, items: [sayT('రాయి పొరలు పొరలుగా!', 0, 5.5, 0.33, '#8a6a44')] });
}

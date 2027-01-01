// And if water like a river comes midway?
import { Wd, art, boreT, ez, line, sayT, wavT, workT } from './atal.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.00 pop 2.00
  return art(stage, dur, { bg: g => boreT(g), fg: (g, t) => { const k = ez((t - 0.80) / .5), lv = ez((t - 1.10) / 1.2); if (k > 0) { for (let i = 0; i < 5; i++) { const X = 360 + i * 90, w = Math.sin(t * 14 + i) * 8; line(g, [[X, 330], [X + w, 330 + 860 * k]], '#3aa0ea', 84); } for (let i = 0; i < 5; i++) line(g, [[345 + i * 90, 350 + ((t * 900 + i * 170) % 700)], [345 + i * 90, 470 + ((t * 900 + i * 170) % 700)]], '#d6f0ff', 12); } if (lv > 0) { g.save(); g.beginPath(); g.rect(100, 300, 880, 926); g.clip(); wavT(g, 90, 990, 1230 - lv * 230, t * 2, 'rgba(47,143,214,.92)', 400, 18); g.restore(); } workT(g, 800, 1226, 420, k > .3 ? 'o' : 'h', k > .3 ? 'up' : 'down'); }, items: [sayT('నది లాంటి నీళ్ళు వస్తే?', 0, 5.5, 0.90, '#2f7fd0')], shake: [[1.00, .04]] });
}

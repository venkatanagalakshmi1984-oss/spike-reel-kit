// It sits inside the rock as grains too small to see.
import { Wd, art, boulT, cir, ez, flatT, h1, lerp, line, nugT, pk, sayT, tagT } from './mine.js';
export async function build({ dur = 4.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 whoosh 1.33 ding 3.43
  return art(stage, dur, { bg: g => flatT(g, '#e9eef2', '#8b98a5'), fg: (g, t) => { boulT(g, 500, 760, 1.15, null, 46); const k = ez((t - 1.23) / .8), x = lerp(1250, 560, k), y = lerp(1100, 740, k); if (k > 0) { line(g, [[x + 170, y + 170], [x + 340, y + 340]], INK, 76); line(g, [[x + 170, y + 170], [x + 340, y + 340]], '#e0592a', 48); g.save(); g.beginPath(); g.arc(x, y, 236, 0, 7); g.clip(); g.fillStyle = '#9aa2a9'; g.fillRect(x - 240, y - 240, 480, 480); for (let i = 0; i < 12; i++) { const X = x - 190 + (i % 4) * 126 + h1(i) * 30, Y = y - 150 + Math.floor(i / 4) * 130 + h1(i + 3) * 40; nugT(g, X, Y, (.42 + h1(i + 6) * .3) * (t > 3.13 ? 1 + .12 * Math.sin(t * 9 + i) : 1), i); } g.restore(); cir(g, x, y, 240, null, 42, INK); cir(g, x, y, 240, null, 20, '#ffd23c'); } tagT(g, 'రాయి', 190, 480, null, null, '#4a4f57', pk(t, 0.13), 64); }, items: [sayT('కంటికి కనపడదు!', 0, 5.5, 1.23, '#8338ec', { hide: 2.63 }), sayT('చిన్న చిన్న రేణువులు', 0, 5.5, 2.67, '#8a6a44')] });
}

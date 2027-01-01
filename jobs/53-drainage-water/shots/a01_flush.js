// As soon as you press flush, where does that water go?
import { Wd, art, at, cir, ez, h1, lerp, line, pk, potyT, qT, rr, sayT } from './drain.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx click 0.80 rush 1.00 pop 2.30
  return art(stage, dur, { bg: g => { g.fillStyle = '#bfe3ee'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) rr(g, j * 142 - 10, 150 + i * 92, 134, 84, 6, (i + j) % 2 ? '#d8f0f7' : '#cbe8f1', 'rgba(28,22,18,.12)', 4); g.fillStyle = '#8fa9b5'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 13); }, fg: (g, t) => { const f = t > 0.90; potyT(g, 420, 1190, 1.35, f ? t - 0.90 + .1 : -1); const h = ez((t - 0.30) / .5); if (t < 1.30) { at(g, lerp(800, 470, h), 500, 1, () => { line(g, [[0, 60], [260, -30]], INK, 86); line(g, [[0, 60], [260, -30]], '#fff', 62); cir(g, -6, 66, 50, '#fff', 13); }); } if (f) for (let i = 0; i < 14; i++) { const q = (h1(i) + t * 1.6) % 1, a = h1(i + 3) * 3.1 + 3.1; cir(g, 430 + Math.cos(a) * 210 * q, 860 + Math.sin(a) * 170 * q + q * q * 150, 14, '#3aa0ea', 6); } qT(g, 840, 700, 130, pk(t, 2.20) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('ఈ నీళ్ళు ఎక్కడికి?', 0, 5.5, 1.60, '#e01b1b')] });
}

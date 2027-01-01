// A special paste is put on a long stick.
import { Wd, art, at, cir, ez, flatT, line, pk, rr, sayT, stickT, tagT, txtT } from './fuel.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 pop 1.73 whoosh 2.63
  return art(stage, dur, { bg: g => flatT(g, '#c9f2d6', '#4fae74'), fg: (g, t) => { const p = 330 * ez((t - 2.53) / .7); stickT(g, 430, 1200, 800, p, 0, 0, 1); tagT(g, 'పొడవాటి కర్ర', 740, 480, 462, 520, '#fff', pk(t, 0.35), 54); at(g, 740, 960, pk(t, 1.63), () => { rr(g, -130, -60, 260, 190, 30, '#ffe14a', INK, 15); rr(g, -146, -110, 292, 70, 20, '#e01b1b', INK, 14); txtT(g, 'పేస్ట్', 0, 46, 84, INK); }); if (t > 2.53) { const y = 1190 - p; line(g, [[460, y], [590, y + 30]], INK, 40); line(g, [[460, y], [590, y + 30]], '#f3efe6', 22); cir(g, 452, y, 30, '#ffe14a', 10); } }, items: [sayT('ప్రత్యేకమైన పేస్ట్', 0, 5.5, 1.63, '#1f9d4d')] });
}

// Like a pin in the pages of a book!
import { Wd, art, at, boomT, ez, lerp, line, pk, roomT, rr, sayT, tagT } from './coal.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 click 1.17 ding 1.37
  return art(stage, dur, { bg: g => roomT(g, '#d9f2dc', 1180), fg: (g, t) => { const q = ez((t - 1.02) / .2); for (let i = 7; i >= 0; i--) at(g, 540, 800, 1, () => { rr(g, -290 + i * 14, -350 + i * 12, 540, 690, 12, i ? ['#f1ead8', '#ffe9b0'][i % 2] : '#fffdf4', INK, i ? 6 : 11); }, (1 - q) * (i - 3) * .035); at(g, 540, 800, 1, () => { for (let i = 0; i < 8; i++) rr(g, -220, -190 + i * 62, i % 4 === 3 ? 260 : 420, 20, 10, '#9aa7b2'); }, (1 - q) * -.1); const y = lerp(330, 530, q); at(g, 380, y, 1, () => { line(g, [[-80, 34], [-80, 0], [80, 0], [80, 34]], INK, 40); line(g, [[-80, 34], [-80, 0], [80, 0], [80, 34]], '#c9d2da', 20); }, -.5); if (t > 1.19) boomT(g, 'టక్!', 800, 520, 120, pk(t, 1.19)); tagT(g, 'పిన్ను = బోల్టు', 520, 1120, null, null, '#fff', pk(t, 1.07), 68); }, items: [sayT('పుస్తకానికి పిన్ను లాగా!', 0, 5.5, 0.21, '#8338ec')], shake: [[1.19, .05]] });
}

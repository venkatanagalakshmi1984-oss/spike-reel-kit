// They mix the powder in a special liquid.
import { Wd, art, at, cir, ell, h1, poly, roomT, rr, sayT, tubT, txtT } from './mine.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.73 pop 1.93
  return art(stage, dur, { bg: g => roomT(g, '#e3dcf5', 1180, '#8d83ab'), fg: (g, t) => { const P = t > 0.33; tubT(g, 540, 1160, 640, 560, .68, '#35c6b4', t, () => { for (let i = 0; i < 46; i++) { const q = (h1(i) + t * .35) % 1; if (P) cir(g, 260 + h1(i + 4) * 560 + Math.sin(t * 3 + i) * 20, 800 + q * 340, 8, i % 4 ? '#9aa3ab' : '#ffc928', 3); } at(g, 540, 980, 1, () => { rr(g, -9, -500, 18, 500, 4, '#59636b', INK, 8); for (const s of [-1, 1]) ell(g, s * 74 * Math.cos(t * 9), 0, 74 * Math.abs(Math.cos(t * 9)) + 8, 22, '#c9d2da', 9); }); }); at(g, 300, 430, 1, () => { poly(g, [[-120, -90], [110, -90], [90, 90], [-100, 90]], '#c9a36a', 15); txtT(g, 'పిండి', -6, 6, 66, INK); }, P ? 1.1 : 0); if (P) for (let i = 0; i < 20; i++) { const q = (h1(i) + t * 1.8) % 1; cir(g, 400 + h1(i + 3) * 50, 470 + q * 300, 8, i % 5 ? '#aab2b8' : '#ffc928', 0); } }, items: [sayT('ప్రత్యేకమైన ద్రవం', 0, 5.5, 1.13, '#1f9d4d')] });
}

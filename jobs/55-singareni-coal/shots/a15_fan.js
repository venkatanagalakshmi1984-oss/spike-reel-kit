// The answer: big fans!
import { Wd, art, at, cir, cloudT, faceT, h1, line, pk, poly, rr, sayT, skyT, workT } from './coal.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.97 rush 1.27
  return art(stage, dur, { bg: g => { skyT(g, 1180, '#5cb8f5', '#e8f8ff'); cloudT(g, 220, 430, .9); g.fillStyle = '#9aa3ab'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 13); }, fg: (g, t) => { const k = pk(t, 0.25); at(g, 410, 800, k, () => { rr(g, -350, -350, 700, 720, 40, '#2f7fd0', INK, 20); cir(g, 0, 0, 310, '#1c2a3a', 20); for (let i = 0; i < 6; i++) { const a = t * 11 + i * Math.PI / 3; poly(g, [[0, 0], [Math.cos(a) * 280, Math.sin(a) * 280], [Math.cos(a + .3) * 300, Math.sin(a + .3) * 300, Math.cos(a + .55) * 260, Math.sin(a + .55) * 260]], '#dfe7ee', 12); } cir(g, 0, 0, 104, '#ffd23c', 15); faceT(g, 0, 0, 74, 'h'); }); if (k > .9) for (let i = 0; i < 7; i++) { const q = (h1(i) + t * 1.7) % 1, X = 700 + q * 420, Y = 560 + i * 66; line(g, [[X, Y], [X + 50, Y - 18, X + 100, Y]], '#fff', 14); } workT(g, 910, 1214, 400, 'h', 'up'); }, items: [sayT('జవాబు: పెద్ద ఫ్యాన్లు!', 0, 5.5, 0.77, '#1f9d4d')] });
}

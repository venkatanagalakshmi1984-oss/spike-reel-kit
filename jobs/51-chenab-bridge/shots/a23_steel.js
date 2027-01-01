// The steel used: about twenty five thousand tons!
import { Wd, art, at, boom, clamp01, flatT, pk, poly, rr, sayT, txtT } from './chenab.js';
export async function build({ dur = 4.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.20 rush 2.50 boom 4.00
  return art(stage, dur, { bg: g => flatT(g, '#e9eef2', '#8b98a5'), fg: (g, t) => { const n = Math.floor(clamp01((t - 0.90) / 2.6) * 21); let k = 0; for (let r = 0; r < 6; r++) for (let c = 0; c < 6 - r; c++) { if (k++ >= n) continue; const X = 540 + (c - (5 - r) / 2) * 156, Y = 1150 - r * 92; poly(g, [[X - 70, Y - 76], [X + 70, Y - 76], [X + 70, Y - 52], [X + 16, Y - 52], [X + 16, Y - 20], [X + 70, Y - 20], [X + 70, Y + 6], [X - 70, Y + 6], [X - 70, Y - 20], [X - 16, Y - 20], [X - 16, Y - 52], [X - 70, Y - 52]], '#8fb0c8', 11); } at(g, 540, 480, pk(t, 2.70), () => { rr(g, -350, -84, 700, 168, 50, '#1c1612', '#fff', 11); txtT(g, '25,000 టన్నులు', 0, 8, 96, '#ffd23c', 640); }); }, items: [sayT('ఎంత ఉక్కు?', 0, 5.5, 1.10, '#8338ec')], shake: [4.05] });
}

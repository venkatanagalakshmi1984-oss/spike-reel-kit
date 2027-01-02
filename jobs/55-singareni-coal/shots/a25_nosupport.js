// There the roof has no support at all!
import { FY, LAY, RY, Wd, art, boom, cir, crossT, faceT, faceW, h1, pk, rr, sayT, workT } from './coal.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77 boom 2.07
  return art(stage, dur, { fg: (g, t) => { const s = Math.sin(t * 34) * 3; faceW(g, t, { fx: 900 }); g.save(); g.translate(0, s); faceT(g, 480, 460, 110, 'a'); g.restore(); for (const [i, X] of [[0, 200], [1, 480], [2, 760]]) { const k = pk(t, 0.67 + i * .14); g.globalAlpha = .9 * k; g.setLineDash([30, 24]); rr(g, X - 48, 630, 96, 490, 8, 'rgba(255,255,255,.10)', '#fff', 11); g.setLineDash([]); g.globalAlpha = 1; crossT(g, X, 830, 74, pk(t, 1.67 + i * .1)); } workT(g, 345, FY - 4, 360, 'o', 'down'); for (let i = 0; i < 7; i++) { const q = (h1(i) + t * 1.2) % 1; cir(g, 60 + h1(i + 5) * 800, RY + q * (FY - RY), 7 + h1(i) * 10, LAY[i % 6], 6); } }, items: [sayT('పైకప్పుకి ఆధారం లేదు!', 0, 5.5, 0.67, '#e01b1b', { w: 3.05 })], shake: [[2.07, .07]] });
}

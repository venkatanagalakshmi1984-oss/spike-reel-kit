// Like water inside a sponge.
import { Wd, art, at, cir, dropT, faceT, flatT, h1, rr, sayT } from './seaoil.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.15 rush 0.90
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { const s = t > 0.80 ? Math.sin((t - 0.80) * 7) * .07 : 0; at(g, 540, 740, 1, () => { g.scale(1 + s, 1 - s * 1.6); rr(g, -310, -190, 620, 380, 60, '#ffd23c', INK, 20); for (let i = 0; i < 34; i++) { const x = -260 + h1(i) * 520, y = -150 + h1(i + 7) * 300, r = 13 + h1(i + 3) * 20; if (Math.abs(x) < 120 && Math.abs(y) < 76) continue; cir(g, x, y, r, '#2f8fd6', 8); } faceT(g, 0, 0, 90, 'h'); }); if (t > 0.80) for (let i = 0; i < 12; i++) { const q = (h1(i) + t * 1.1) % 1; dropT(g, 280 + i * 48, 950 + q * 240, 24 * (1 - q * .4), '#5cc4ff', null, 7); } }, items: [sayT('స్పాంజ్‌లో నీళ్ళలాగా', 0, 5.5, 0.10, '#2f7fd0')] });
}

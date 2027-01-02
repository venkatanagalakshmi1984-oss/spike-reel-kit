// Second enemy: the roof!
import { FY, LAY, RY, Wd, art, boom, cir, faceT, galT, h1, sayT, workT } from './coal.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.07
  return art(stage, dur, { fg: (g, t) => { const s = t > 0.97 ? Math.sin(t * 50) * 5 : 0; g.save(); g.translate(0, s); galT(g, t); g.restore(); faceT(g, 540, 440 + s, 150, 'a'); for (let i = 0; i < 9; i++) { const q = (h1(i) + t * 1.3) % 1; if (t > 0.87) cir(g, 80 + h1(i + 5) * 920, RY + q * (FY - RY), 8 + h1(i) * 12, LAY[i % 6], 7); } workT(g, 540, FY - 4, 400, 'o', 'down'); }, items: [sayT('శత్రువు 2: పైకప్పు!', 0, 5.5, 0.29, '#e01b1b')], shake: [1.07] });
}

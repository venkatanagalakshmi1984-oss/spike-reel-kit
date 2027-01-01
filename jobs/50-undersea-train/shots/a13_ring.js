// As soon as it is dug, concrete pieces are placed in a circle.
import { Wd, art, cir, clamp01, h1, pk, rr, sayT, segsT, tickT } from './utrain.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.73 pop 1.23 pop 1.73 pop 2.23 ding 2.83
  return art(stage, dur, { bg: g => { g.fillStyle = '#f1ecd9'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 90; i++) rr(g, h1(i) * 1080 - 50, h1(i + 9) * 1900, 50 + h1(i + 3) * 90, 14, 7, i % 2 ? '#dcd2b0' : '#fffdf4'); cir(g, 540, 800, 410, '#8a7f62', 18); cir(g, 540, 800, 320, '#2b2622', 0); }, fg: (g, t) => { segsT(g, 540, 800, 400, 2 + clamp01((t - 0.33) / 2.3) * 6); tickT(g, 540, 800, 170, pk(t, 2.63)); }, items: [sayT('గుండ్రంగా పేరుస్తారు', 0, 5.5, 1.43, '#2f7fd0')] });
}

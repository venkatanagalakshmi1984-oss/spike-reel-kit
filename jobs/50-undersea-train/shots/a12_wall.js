// Step three: the wall.
import { Wd, art, boom, cir, clamp01, h1, personD, pk, rr, sayT, segsT, tagT } from './utrain.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 boom 1.27
  return art(stage, dur, { bg: g => { g.fillStyle = '#f1ecd9'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 90; i++) rr(g, h1(i) * 1080 - 50, h1(i + 9) * 1900, 50 + h1(i + 3) * 90, 14, 7, i % 2 ? '#dcd2b0' : '#fffdf4'); cir(g, 540, 800, 410, '#8a7f62', 18); cir(g, 540, 800, 320, '#2b2622', 0); }, fg: (g, t) => { segsT(g, 540, 800, 400, clamp01((t - 0.87) / .8) * 2); personD(g, 540, 1110, 380, 'guy', 'h', 'up', { body: '#ff8a1a' }); tagT(g, 'కాంక్రీట్ ముక్క', 250, 1180, 400, 1110, '#fff', pk(t, 1.27), 56); }, items: [sayT('3. గోడ కట్టడం', 0, 5.5, 0.27, '#e01b1b')] });
}

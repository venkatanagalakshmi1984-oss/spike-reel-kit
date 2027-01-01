// It is hotter down there.
import { Wd, art, at, cir, dropT, ez, h1, lerp, pk, rr, sayT, tunT, workT } from './mine.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.57 pop 1.07
  return art(stage, dur, { fg: (g, t) => { tunT(g, t); g.fillStyle = 'rgba(255,90,20,' + (.18 + .06 * Math.sin(t * 6)) + ')'; g.fillRect(0, 0, 1080, 1920); workT(g, 420, 1226, 560, 'z', 'open'); for (let i = 0; i < 5; i++) { const q = (h1(i) + t * 1.4) % 1; dropT(g, 420 + (i % 2 ? 1 : -1) * (100 + q * 40), 720 + q * 160, 20, '#8fe3ff', null, 6); } at(g, 800, 900, pk(t, 0.57), () => { rr(g, -40, -240, 80, 380, 40, '#fff', INK, 15); cir(g, 0, 160, 76, '#e01b1b', 15); const h = lerp(60, 330, ez((t - 0.67) / .6)); rr(g, -19, 130 - h, 38, h, 16, '#e01b1b'); }); }, items: [sayT('కింద చాలా వేడి!', 0, 5.5, 0.61, '#c2410c')] });
}

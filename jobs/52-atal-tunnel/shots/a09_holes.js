// Step one, holes: drill deep holes in the rock.
import { Wd, art, cir, ez, h1, jumbT, line, pk, rockT, sayT, tagT } from './atal.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 rush 1.67 rush 2.57
  return art(stage, dur, { fg: (g, t) => { rockT(g, 0, 0, 1080, 1920, '#7d7771', '#3f3c3a', 7); g.fillStyle = '#57504a'; g.fillRect(0, 480, 660, 720); line(g, [[0, 480], [660, 480], [660, 1200]], INK, 18); g.fillStyle = '#6b6259'; g.fillRect(0, 1200, 1080, 720); line(g, [[0, 1200], [1080, 1200]], INK, 14); const d = t > 1.57 ? ez((t - 1.57) / 1.4) : 0; for (let i = 0; i < 5; i++) { const Y = 560 + i * 130, k = i === 1 || i === 2 ? d : 1; line(g, [[660, Y], [660 + 300 * (i === 1 || i === 2 ? d : 1) + .1, Y]], INK, 36); } jumbT(g, 235 + d * 40, 1200, .98, t, d); if (d > 0 && d < 1) for (let i = 0; i < 12; i++) { const q = (h1(i) + t * 2) % 1; cir(g, 650 - q * 120, 830 + (i % 2) * 130 + (h1(i + 3) - .5) * 90 * q, 9 + 12 * q, 'rgba(210,200,190,.7)', 0); } tagT(g, 'లోతైన రంధ్రం', 800, 480, 820, 560, '#fff', pk(t, 2.27), 58); }, items: [sayT('1. రంధ్రాలు చేయడం', 0, 5.5, 0.27, '#e01b1b')] });
}

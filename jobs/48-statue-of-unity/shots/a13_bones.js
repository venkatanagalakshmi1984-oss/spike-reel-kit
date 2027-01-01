// It is like our frame of bones.
import { Wd, art, at, flatT, line, pk, rr, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.60 pop 1.20
  return art(stage, dur, { bg: g => flatT(g, '#ffe0ec', '#e0709c'), fg: (g, t) => { statT(g, 290, 1160, .8, { core: 1, cage: 1, full: 0 }); at(g, 790, 700, pk(t, 0.50), () => { rr(g, -190, -250, 380, 520, 120, '#ffd9b8', INK, 18); line(g, [[0, -200], [0, 210]], INK, 52); line(g, [[0, -200], [0, 210]], '#fff', 30); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const Y = -160 + i * 68, w = 130 - Math.abs(i - 2) * 14; for (const [c, l] of [[INK, 38], ['#fff', 20]]) line(g, [[s * 14, Y], [s * w, Y - 20, s * w, Y + 50]], c, l); } }); tagT(g, 'ఎముకల గూడు', 790, 1080, null, null, '#fff', pk(t, 1.10), 56); }, items: [sayT('మన ఎముకల లాగే!', 0, 5.5, 0.60, '#8338ec')] });
}

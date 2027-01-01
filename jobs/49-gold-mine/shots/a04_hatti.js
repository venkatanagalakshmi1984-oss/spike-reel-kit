// This is the count of the Hatti gold mine in Karnataka.
import { Wd, art, at, line, look, mineW, pk, rr, sayT, txtT } from './mine.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 pop 1.73
  return art(stage, dur, { fg: (g, t) => { look(g, 560, -260, .96, () => { mineW(g, t, { lift: 150 + Math.sin(t) * 60 }); at(g, 905, 0, pk(t, 0.53), () => { line(g, [[0, 0], [0, -260]], INK, 34); line(g, [[0, 0], [0, -260]], '#8a4a22', 18); rr(g, -150, -360, 300, 120, 16, '#1f9d4d', INK, 14); txtT(g, 'కర్ణాటక', 0, -296, 72, '#fff'); }); }); }, items: [sayT('హట్టి బంగారు గని', 0, 5.5, 1.63, '#e01b1b')] });
}

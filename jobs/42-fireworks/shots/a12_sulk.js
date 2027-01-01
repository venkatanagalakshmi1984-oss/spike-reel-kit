// The sulking colour!
import { Wd, art, cir, faceT, flatT, line, sayT } from './fire.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23
  return art(stage, dur, { bg: g => flatT(g, '#cfe3ff', '#3f6fc0'), fg: (g, t) => { const s = Math.sin(t * 4) * 12; cir(g, 540 + s, 790, 280, '#4aa3ff', 22); faceT(g, 540 + s, 770, 190, 'a'); for (const d of [-1, 1]) for (const [C, w] of [[INK, 66], ['#4aa3ff', 40]]) line(g, [[540 + s + d * 260, 860], [540 + s + d * 190, 1000, 540 + s - d * 70, 990]], C, w); }, items: [sayT('అలిగే రంగు!', 0, 5.5, 0.03, '#8338ec')] });
}

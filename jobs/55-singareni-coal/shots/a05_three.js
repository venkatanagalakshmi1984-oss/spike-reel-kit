// ...these three dangers are always there!
import { Wd, art, at, dangC, flatT, pk, rr, sayT, txtT } from './coal.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.40 pop 0.75 pop 1.10
  return art(stage, dur, { bg: g => flatT(g, '#ffe0b0', '#b5532c'), fg: (g, t) => { for (let i = 0; i < 3; i++) { const Y = 480 + i * 285, k = pk(t, 0.32 + i * .34); at(g, 540, Y, k, () => { rr(g, -380, -118, 800, 236, 60, '#fff', INK, 17); txtT(g, ['పైకప్పు', 'గ్యాస్', 'ఊపిరి'][i], 130, 8, 124, '#e01b1b', 480); }); dangC(g, i, 210, Y, k * (1 + .03 * Math.sin(t * 9 + i))); } }, items: [sayT('3 ప్రమాదాలు!', 0, 5.5, 0.30, '#e01b1b')] });
}

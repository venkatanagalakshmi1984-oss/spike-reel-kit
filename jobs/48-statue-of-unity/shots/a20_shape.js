// And its legs are thin and its top is wide.
import { Wd, arrT, art, landT, pk, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.00 pop 2.40
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { statT(g, 540, 1190, .88); const a = pk(t, 1.00), b = pk(t, 2.35); if (a > 0) { arrT(g, 250, 1120, 420, 1120, '#2f7fd0', 32, a); arrT(g, 830, 1120, 660, 1120, '#2f7fd0', 32, a); tagT(g, 'సన్నం', 200, 1000, null, null, '#2f7fd0', a, 66); } if (b > 0) { arrT(g, 380, 620, 200, 620, '#e01b1b', 34, b); arrT(g, 700, 620, 880, 620, '#e01b1b', 34, b); tagT(g, 'వెడల్పు', 870, 490, null, null, '#e01b1b', b, 66); } }, items: [sayT('కాళ్ళు సన్నం...', 0, 5.5, 0.60, '#2f7fd0', { hide: 1.80 }), sayT('పైన వెడల్పు!', 0, 5.5, 1.84, '#e01b1b')] });
}

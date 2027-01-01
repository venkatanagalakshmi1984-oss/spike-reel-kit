// At the end of the hammer are very hard metal buttons.
import { Wd, art, at, cir, flatT, pk, poly, rr, sayT, tagT } from './bore.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.97 pop 2.07
  return art(stage, dur, { bg: g => flatT(g, '#e9eef2', '#8b98a5'), fg: (g, t) => { at(g, 540, 690, 1 + .01 * Math.sin(t * 9), () => { rr(g, -120, -380, 240, 330, 20, '#2f7fd0', INK, 20); poly(g, [[-170, -70], [170, -70], [260, 230], [-260, 230]], '#8b939b', 20); for (let i = 0; i < 5; i++) { const k = .6 + .4 * pk(t, 1.27 + i * .12); cir(g, -208 + i * 104, 244, 50 * k, '#ffd23c', 14); cir(g, -222 + i * 104, 228, 13 * k, '#fff', 0); } }); tagT(g, 'గట్టి లోహం', 800, 1130, 644, 950, '#e01b1b', pk(t, 1.77), 56); }, items: [sayT('చాలా గట్టి గుండీలు', 0, 5.5, 0.93, '#8338ec')] });
}

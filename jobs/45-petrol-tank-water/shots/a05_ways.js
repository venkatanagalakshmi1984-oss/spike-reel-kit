// How does water get in? There are two ways.
import { Wd, art, at, cir, dropT, flatT, pk, qT, rr, sayT, txtT } from './fuel.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.20 pop 2.00 pop 2.30
  return art(stage, dur, { bg: g => flatT(g, '#bfe6ff', '#4b9fd8'), fg: (g, t) => { dropT(g, 540, 560, 150 * (1 + .03 * Math.sin(t * 8)), '#3aa0ea', 'h'); qT(g, 800, 420, 84, pk(t, 1.00) * (1 - pk(t, 1.90))); for (const [n, s, a, x] of [['1', 'మూత', 2.00, 290], ['2', 'గాలి', 2.30, 790]]) at(g, x, 990, pk(t, a), () => { rr(g, -200, -130, 400, 260, 50, '#fff', INK, 15); cir(g, 0, -120, 70, '#e01b1b', 13); txtT(g, n, 0, -112, 92, '#fff'); txtT(g, s, 0, 40, 110, INK); }); }, items: [sayT('నీళ్ళు ఎలా వస్తాయి?', 0, 5.5, 0.20, '#8338ec', { hide: 1.94 }), sayT('రెండు దారులు!', 0, 5.5, 2.00, '#e01b1b')] });
}

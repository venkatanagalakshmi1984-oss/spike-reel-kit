// What aunty saw was an onion!
import { Wd, art, at, cir, flatT, onioT, personD, pk, rr, sayT } from './fire.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.17 ding 1.47
  return art(stage, dur, { bg: g => flatT(g, '#ffe3b8', '#e0853c'), fg: (g, t) => { personD(g, 260, 1230, 600, 'pinni', t > 1.17 ? 'a' : 'o', 'hips'); at(g, 720, 740, pk(t, 0.27), () => { rr(g, -300, -320, 600, 640, 90, '#fff', INK, 18); onioT(g, 0, 10, 1); }); for (const [x, y, r] of [[420, 950, 26], [370, 900, 16]]) cir(g, x, y, r * pk(t, 0.17) + .01, '#fff', 11); }, items: [sayT('ఉల్లిపాయ!', 0, 5.5, 1.17, '#8338ec')] });
}

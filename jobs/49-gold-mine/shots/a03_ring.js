// That means one small ring.
import { Wd, art, boulT, flatT, pk, ringT, sayT, starT, txtT } from './mine.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.87 ding 1.27
  return art(stage, dur, { bg: g => flatT(g, '#ffe0ec', '#e0709c'), fg: (g, t) => { boulT(g, 260, 920, .6, 'h', 0); txtT(g, '=', 520, 900, 200 * Math.max(.01, pk(t, 0.57)), INK); ringT(g, 800, 850, 1.1 * pk(t, 0.87) * (1 + .03 * Math.sin(t * 8))); starT(g, 940, 690, 60, pk(t, 1.27)); txtT(g, '1 టన్ను', 260, 1110, 66, INK); }, items: [sayT('ఒక చిన్న ఉంగరం!', 0, 5.5, 0.67, '#8338ec')] });
}

// But that is only a shirt worn on top.
import { Wd, art, ez, flatT, lerp, pk, sayT, shirtT, tagT } from './statue.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 1.23 pop 1.63
  return art(stage, dur, { bg: g => flatT(g, '#ffe9c2', '#c98a4e'), fg: (g, t) => { const k = ez((t - 0.53) / .9); shirtT(g, 540, lerp(-300, 760, k), 1.45 + .03 * Math.sin(t * 6)); tagT(g, 'కంచు చొక్కా', 540, 1210, null, null, '#fff', pk(t, 1.58), 76); }, items: [sayT('అది చొక్కా మాత్రమే!', 0, 5.5, 1.63, '#e01b1b')] });
}

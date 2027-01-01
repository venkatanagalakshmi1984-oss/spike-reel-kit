// There is sodium in our kitchen salt too!
import { Wd, art, personD, pk, roomT, saltT, sayT, tagT } from './fire.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.03 ding 1.83
  return art(stage, dur, { bg: g => roomT(g, '#ffe3b8', 1180), fg: (g, t) => { saltT(g, 400, 1020, 1.25 * pk(t, 0.23)); tagT(g, 'సోడియం', 790, 680, 530, 900, '#ffd23c', pk(t, 1.73), 80); personD(g, 850, 1226, 380, 'pinni', 'h', 'down'); }, items: [sayT('మన ఉప్పులో కూడా!', 0, 5.5, 0.83, '#e01b1b')] });
}

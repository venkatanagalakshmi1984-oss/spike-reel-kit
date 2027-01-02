// Under them, a machine with steel teeth...
import { Wd, art, at, drumT, flatT, pk, sayT, tagT } from './coal.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.73 pop 1.93
  return art(stage, dur, { bg: g => flatT(g, '#ffdfc2', '#b5532c'), fg: (g, t) => { const k = pk(t, 0.33); at(g, 540, 780, k, () => drumT(g, 0, 0, 320, t * .5, 'a')); tagT(g, 'ఉక్కు పళ్ళు', 820, 1170, 720, 1050, '#fff', pk(t, 1.83), 66); }, items: [sayT('ఉక్కు పళ్ళున్న మెషిన్!', 0, 5.5, 1.53, '#e01b1b')] });
}

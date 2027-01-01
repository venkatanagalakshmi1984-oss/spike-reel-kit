// Inside there is a fuse that burns slowly.
import { Wd, art, clamp01, flatT, pk, sayT, shelT, tagT } from './fire.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.40 zap 1.00 pop 2.30
  return art(stage, dur, { bg: g => flatT(g, '#ffe9c2', '#c98a4e'), fg: (g, t) => { shelT(g, 500, 720, 1, t, { fuse: clamp01((t - 0.40) / 3) * .8 }); tagT(g, 'ఒత్తి', 830, 1090, 515, 1060, '#fff', pk(t, 2.10), 84); }, items: [sayT('నెమ్మదిగా కాలే ఒత్తి!', 0, 5.5, 0.90, '#e01b1b')] });
}

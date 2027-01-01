// Secret two: shape.
import { Wd, art, at, faceT, flatT, line, pk, sayT, stonesT } from './sagar.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 ding 1.63
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { const k = pk(t, 1.13); at(g, 540, 800, k, () => { g.translate(-720, -790); stonesT(g, [[540, 1130], [548, 420], [640, 420], [664, 560], [900, 1130]], 3); faceT(g, 690, 880, 84, 'h'); }); if (k > .9) { g.setLineDash([30, 22]); line(g, [[330, 1160], [345, 410], [490, 410], [520, 560], [760, 1160], [330, 1160]], '#e01b1b', 11); g.setLineDash([]); } }, items: [sayT('రహస్యం 2: ఆకారం!', 0, 5.5, 0.33, '#e01b1b')] });
}

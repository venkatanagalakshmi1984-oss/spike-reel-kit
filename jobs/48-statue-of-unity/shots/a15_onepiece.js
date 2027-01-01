// It cannot be made as one piece.
import { Wd, art, at, boom, bronzeT, crossT, flatT, pk, sayT } from './statue.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.63 pop 1.13
  return art(stage, dur, { bg: g => flatT(g, '#e9eef2', '#8b98a5'), fg: (g, t) => { at(g, 540, 800, 1, () => { g.save(); g.translate(0, 400); g.scale(.82, .82); body1(g); g.restore(); }); function body1(q) { bronzeT(q); } crossT(g, 540, 780, 200, pk(t, 1.08)); }, items: [sayT('ఒకే ముక్క? కుదరదు!', 0, 5.5, 0.23, '#e01b1b')], shake: [1.13] });
}

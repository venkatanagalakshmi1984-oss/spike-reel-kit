// Not even one metre!
import { Wd, arrT, art, boom, flatT, line, pk, sayT, tagT } from './utrain.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.90
  return art(stage, dur, { bg: g => flatT(g, '#e3f3da', '#5d9a63'), fg: (g, t) => { for (const [s, y] of [[0, 760], [1, 850]]) { const a = s ? 560 : -20, b = s ? 1100 : 520; line(g, [[a, y], [b, y]], INK, 250); line(g, [[a, y], [b, y]], '#b9c2ca', 216); line(g, [[a, y], [b, y]], '#2b2622', 150); } line(g, [[540, 560], [540, 760]], '#e01b1b', 9); for (const Y of [760, 850]) line(g, [[470, Y], [610, Y]], '#ffe14a', 13); arrT(g, 540, 690, 540, 756, '#e01b1b', 20); arrT(g, 540, 920, 540, 854, '#e01b1b', 20); tagT(g, '1 మీటర్ కంటే తక్కువ', 540, 1110, null, null, '#fff', pk(t, 0.50), 70); }, items: [sayT('ఒక్క మీటర్ కూడా లేదు!', 0, 5.5, 0.50, '#e01b1b')], shake: [0.90] });
}

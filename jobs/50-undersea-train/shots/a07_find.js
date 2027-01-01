// Step one: look for the right soil.
import { Wd, art, at, ez, lerp, line, look, pk, poly, rr, sayT, seaW, tagT } from './utrain.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 pop 1.63
  return art(stage, dur, { fg: (g, t) => { const d = lerp(820, 1480, ez((t - 0.73) / 1.5)); look(g, 540, 900, 1, () => { seaW(g, t, {}); at(g, 540, 300, 1, () => { poly(g, [[-230, -60], [230, -60], [180, 30], [-180, 30]], '#e01b1b', 16); rr(g, -70, -150, 140, 90, 10, '#fff', INK, 14); }); line(g, [[540, 320], [540, d]], INK, 34); line(g, [[540, 320], [540, d]], '#c9d2da', 18); poly(g, [[510, d - 10], [570, d - 10], [540, d + 60]], '#ffb703', 11); }, 850); tagT(g, 'మట్టి', 850, 790, 700, 800, '#8a6a44', pk(t, 1.23), 60); tagT(g, 'సుద్ద రాయి', 830, 1010, 660, 1050, '#fff', pk(t, 1.73), 60); }, items: [sayT('1. సరైన మట్టి వెతకడం', 0, 5.5, 0.23, '#e01b1b')] });
}

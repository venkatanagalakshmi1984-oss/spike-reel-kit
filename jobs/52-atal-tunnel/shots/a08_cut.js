// The villages on the other side had no way at all!
import { Wd, art, boom, crossT, line, personD, pk, poly, rr, sayT, skyT, snowT } from './atal.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.60 boom 1.40
  return art(stage, dur, { bg: g => { skyT(g, 1180, '#8fb4cc', '#dfeaf2'); for (const [x, y] of [[150, 560], [560, 470], [950, 590]]) { poly(g, [[x - 420, 1180], [x, y], [x + 420, 1180]], '#a8bccd', 12); poly(g, [[x, y], [x + 92, y + 130], [x + 20, y + 100], [x - 90, y + 130]], '#f6fafc', 0); } g.fillStyle = '#f0f5f8'; g.fillRect(0, 1130, 1080, 800); line(g, [[0, 1130], [1080, 1130]], INK, 12); for (const x of [260, 830]) { rr(g, x - 130, 920, 260, 220, 6, '#c98a52', INK, 15); poly(g, [[x - 170, 930], [x, 790], [x + 170, 930]], '#f6fafc', 15); rr(g, x - 36, 1010, 72, 130, 4, '#6a3f20', INK, 11); } }, fg: (g, t) => { for (const [x, k, m] of [[480, 'nani', 's'], [620, 'guy', 's']]) personD(g, x, 1220, 330, k, m, 'down'); snowT(g, t * 1.6, 70); crossT(g, 540, 640, 120, pk(t, 1.30)); }, items: [sayT('అవతలి ఊళ్ళకి దారే లేదు!', 0, 5.5, 0.60, '#e01b1b')] });
}

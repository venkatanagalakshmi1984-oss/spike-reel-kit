// At that height even a small difference is trouble!
import { Wd, art, boom, ez, flatT, line, personD, pk, sayT, tagT } from './chenab.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.67 boom 2.87
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { const d = 46 * (t > 1.47 ? 1 : ez((t - 0.97) / .4)); for (const s of [0, 1]) { const X = q => s ? 1080 - q : q, y = s ? 760 + d : 760 - d; for (const Y of [y - 80, y + 80]) { line(g, [[X(-20), Y], [X(500), Y]], INK, 60); line(g, [[X(-20), Y], [X(500), Y]], '#c2410c', 38); } for (let i = 0; i < 5; i++) { line(g, [[X(10 + i * 110), y - 80], [X(120 + i * 110 > 490 ? 490 : 120 + i * 110), y + 80]], INK, 26); line(g, [[X(10 + i * 110), y - 80], [X(120 + i * 110 > 490 ? 490 : 120 + i * 110), y + 80]], '#c2410c', 12); } } for (const s of [-1, 1]) line(g, [[470, 680 + s * 46], [610, 680 + s * 46]], '#e01b1b', 9 * pk(t, 1.87) + .01); tagT(g, 'తేడా!', 540, 480, 540, 680, '#e01b1b', pk(t, 2.07), 80); personD(g, 540, 1220, 260, 'guy', t > 2.47 ? 'o' : '-', 'open', { body: '#ff8a1a' }); }, items: [sayT('చిన్న తేడా వచ్చినా కష్టమే!', 0, 5.5, 1.67, '#e01b1b')] });
}

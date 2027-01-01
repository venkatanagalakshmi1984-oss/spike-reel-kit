// Not only a drill, a hammer too.
import { Wd, art, at, flatT, pk, poly, rr, sayT, txtT } from './bore.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.80 pop 2.10
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { at(g, 290, 800, pk(t, 0.80), () => { for (let i = 0; i < 6; i++) poly(g, [[-70 + i * 4, -200 + i * 62], [70 - i * 4, -240 + i * 62], [70 - i * 4, -200 + i * 62], [-70 + i * 4, -160 + i * 62]], i % 2 ? '#aab2b8' : '#c9d2da', 11); poly(g, [[-40, 172], [40, 150], [0, 250]], '#ffd23c', 12); rr(g, -60, -310, 120, 90, 14, '#e0592a', INK, 13); }, 0); txtT(g, 'డ్రిల్', 290, 1130, 76, INK); at(g, 540, 800, pk(t, 2.00), () => txtT(g, '+', 0, 0, 190, '#e01b1b')); at(g, 800, 830, pk(t, 2.10), () => { rr(g, -24, -60, 48, 330, 10, '#b5793f', INK, 14); rr(g, -130, -180, 260, 130, 18, '#59636b', INK, 16); }, -.2 + .3 * Math.abs(Math.sin(t * 9))); if (t > 2.10) txtT(g, 'సుత్తి', 800, 1180, 76, INK); }, items: [sayT('డ్రిల్ ఒక్కటే కాదు...', 0, 5.5, 0.50, '#2f7fd0', { hide: 2.08 }), sayT('సుత్తి కూడా!', 0, 5.5, 2.12, '#e01b1b')] });
}

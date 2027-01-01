// ...and even electricity is made! What is left is manure!
import { Wd, art, at, bulbT, cir, ez, flatT, line, pk, poly, sayT, txtT } from './drain.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx zap 0.17 ding 0.67 pop 2.27
  return art(stage, dur, { bg: g => flatT(g, '#e3f3da', '#5d9a63'), fg: (g, t) => { if (t < 1.47) { bulbT(g, 540, 820, 1.9, t > 0.47); } else { at(g, 540, 1130, pk(t, 1.47), () => { poly(g, [[-360, 40], [-250, -150, 0, -170], [250, -150, 360, 40]], '#6b4f26', 18); for (let i = 0; i < 5; i++) { const X = -240 + i * 120, h = 190 + 60 * (i % 2); const k = ez((t - 1.77 - i * .06) / .5); line(g, [[X, -110], [X, -110 - h * k]], INK, 26); line(g, [[X, -110], [X, -110 - h * k]], '#3c9d3a', 13); if (k > .5) for (const s of [-1, 1]) poly(g, [[X, -110 - h * k * .5], [X + s * 50, -150 - h * k * .6, X + s * 90, -140 - h * k * .5], [X + s * 50, -90 - h * k * .5, X, -110 - h * k * .5]], '#5bbf4a', 9); cir(g, X, -120 - h * k, 36 * k + 1, ['#ffd23c', '#e01b1b', '#fff'][i % 3], 9); } txtT(g, 'ఎరువు', 0, -40, 96, '#fff'); }); } }, items: [sayT('కరెంట్ కూడా!', 0, 5.5, 0.17, '#e01b1b', { hide: 1.47 }), sayT('మిగిలింది ఎరువు!', 0, 5.5, 1.51, '#1f9d4d')] });
}

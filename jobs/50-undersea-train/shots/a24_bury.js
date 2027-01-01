// They turned them aside and buried them right there!
import { Wd, art, at, boom, cir, clamp01, ez, h1, lerp, line, pk, railT, rr, sayT, tagT, tbmT } from './utrain.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.67 rush 1.57 boom 2.77
  return art(stage, dur, { bg: g => { g.fillStyle = '#f1ecd9'; g.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 90; i++) rr(g, h1(i) * 1080 - 50, h1(i + 9) * 1900, 50 + h1(i + 3) * 90, 14, 7, i % 2 ? '#dcd2b0' : '#fffdf4'); }, fg: (g, t) => { const k = ez((t - 0.57) / .9), b = clamp01((t - 1.57) / 1.1); for (const [c, w] of [[INK, 250], ['#b9c2ca', 220], ['#2b2622', 170]]) line(g, [[-20, 640], [1100, 640]], c, w); if (k > 0) { const e = [lerp(560, 800, k), lerp(640, 1020, k)]; line(g, [[460, 690], e], '#8a7f62', 220); } at(g, lerp(640, 800, k), lerp(640, 1010, k), 1, () => tbmT(g, 0, 0, .78, t, { m: b > .9 ? 'z' : 's' }), k * .75); if (b > 0) for (let i = 0; i < 90 * b; i++) cir(g, 330 + h1(i) * 560, 820 + h1(i + 5) * 330, 46, ['#b3bdc6', '#a7b1ba', '#c6ced5'][i % 3], 0); if (b >= 1) tagT(g, 'ఇక్కడే నిద్ర!', 600, 1000, null, null, '#1c1612', pk(t, 2.67), 74); railT(g, lerp(-500, 250, clamp01((t - 2.17) / 1)), 714, .55, { n: 2, m: 'h' }); }, items: [sayT('భూమిలోనే పూడ్చేశారు!', 0, 5.5, 1.57, '#e01b1b')], shake: [2.77] });
}

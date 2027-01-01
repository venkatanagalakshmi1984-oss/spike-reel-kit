// Why did they build it? In winter the road above is closed by snow.
import { Wd, art, at, boom, carT, cir, clamp01, crossT, ez, h1, lerp, mountT, passT, pk, sayT, snowT, tagT } from './atal.js';
export async function build({ dur = 4.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 rush 2.57 boom 3.77
  return art(stage, dur, { bg: g => { mountT(g, { tun: 0 }); passT(g); }, fg: (g, t) => { const k = ez((t - 2.27) / 1.4); for (let i = 0; i < 26; i++) { const u = i / 25, P = [[40, 1040], [260, 800], [380, 640], [540, 470], [690, 640], [830, 800], [1040, 1040]], j = Math.min(5, Math.floor(u * 6)), v = u * 6 - j; cir(g, lerp(P[j][0], P[j + 1][0], v), lerp(P[j][1], P[j + 1][1], v) - 10, (40 + h1(i) * 16) * clamp01(k * 1.6 - h1(i + 2) * .6), '#f6fafc', 0); } at(g, 246, 806, 1, () => carT(g, 0, 0, .5, '#e63946', k > .6 ? 's' : 'h'), -.82); snowT(g, t * 2, 90); tagT(g, 'పాత రోడ్డు', 790, 560, 660, 610, '#fff', pk(t, 2.17, 3.47), 60); crossT(g, 540, 520, 130, pk(t, 3.67)); }, items: [sayT('ఎందుకు కట్టారు?', 0, 5.5, 0.27, '#8338ec', { hide: 2.87 }), sayT('మంచుతో రోడ్డు మూత!', 0, 5.5, 2.91, '#e01b1b')], shake: [3.77] });
}

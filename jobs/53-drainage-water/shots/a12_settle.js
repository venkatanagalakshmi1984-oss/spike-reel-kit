// Step two, standing still: sand and dirt go down to the bottom.
import { Wd, arrT, art, cir, clamp01, ez, h1, lerp, pk, plantB, sayT, tagT, tankT } from './drain.js';
export async function build({ dur = 8.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 pop 2.93 rush 5.43 ding 7.43
  return art(stage, dur, { bg: g => plantB(g), fg: (g, t) => { const k = clamp01((t - 4.83) / 2.6); tankT(g, 540, 1160, 880, 440, .8, k > .6 ? '#9fa36a' : '#8f8b4a', t * (1 - k * .7), () => { for (let i = 0; i < 80; i++) { const x = 120 + h1(i) * 840, y0 = 850 + h1(i + 3) * 260, q = clamp01(k * 1.5 - h1(i + 6) * .5); cir(g, x + Math.sin(t * 2 + i) * 14 * (1 - q), lerp(y0 + Math.sin(t * 2.5 + i) * 10, 1134 - h1(i + 9) * 40, q), 9 + h1(i) * 7, i % 2 ? '#5d4a26' : '#c9a86a', 4); } }); tagT(g, 'ఇసుక, మురికి', 540, 1020, 540, 1120, '#fff', pk(t, 6.03), 62); arrT(g, 250, 880, 250, 1040, '#ffd23c', 34, ez((t - 6.63) / .4)); arrT(g, 830, 880, 830, 1040, '#ffd23c', 34, ez((t - 6.63) / .4)); tagT(g, 'పెద్ద ట్యాంక్', 540, 620, null, null, '#2f7fd0', pk(t, 2.83, 5.93), 66); }, items: [sayT('2. ఆగడం', 0, 5.5, 0.33, '#e01b1b', { hide: 6.63 }), sayT('మురికి అడుగుకి!', 0, 5.5, 6.67, '#8a6a44')] });
}

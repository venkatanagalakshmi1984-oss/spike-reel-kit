// Each gate is as high as a four floor house!
import { Wd, art, at, boom, line, pk, poly, rr, sayT, skyT, tagT } from './sagar.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.47 rush 1.17 boom 2.37
  return art(stage, dur, { bg: g => { skyT(g, 1180, '#5cb8f5', '#dcf0fa'); g.fillStyle = '#8b857a'; g.fillRect(0, 1180, 1080, 800); line(g, [[0, 1180], [1080, 1180]], INK, 13); }, fg: (g, t) => { rr(g, 90, 470, 420, 716, 6, '#e0592a', INK, 20); for (let i = 1; i < 5; i++) line(g, [[104, 470 + i * 143], [496, 470 + i * 143]], INK, 14); for (const X of [200, 300, 400]) line(g, [[X, 480], [X, 1176]], 'rgba(28,22,18,.35)', 9); for (const X of [60, 540]) rr(g, X - 34, 420, 68, 766, 4, '#c4beb2', INK, 15); tagT(g, 'ఒక గేటు', 300, 830, null, null, '#fff', pk(t, 0.37), 70); for (let i = 0; i < 4; i++) { const k = pk(t, 0.97 + i * .22); at(g, 800, 1180 - i * 172, k, () => { rr(g, -170, -172, 340, 172, 4, i % 2 ? '#ffd9a0' : '#ffe9c8', INK, 15); for (const X of [-96, 0, 96]) rr(g, X - 32, -134, 64, 80, 5, '#8fd6fb', INK, 9); }); } at(g, 800, 484, pk(t, 1.97), () => poly(g, [[-200, 8], [0, -70], [200, 8]], '#8338ec', 15)); }, items: [sayT('4 అంతస్తుల ఇల్లంత!', 0, 5.5, 1.07, '#e01b1b')], shake: [2.37] });
}

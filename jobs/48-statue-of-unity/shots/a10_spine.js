// They are the statue's backbone.
import { Wd, arrT, art, clamp01, ez, flatT, line, personD, pk, rr, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 pop 1.13
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { statT(g, 290, 1160, .8, { core: 1, a: .18 }); personD(g, 790, 1190, 800, 'guy', 'h', 'down'); const k = pk(t, 1.03); if (k > 0) { const n = Math.floor(clamp01((t - 1.03) / .5) * 9); for (let i = 0; i < n; i++) { rr(g, 762, 712 + i * 27, 56, 20, 9, '#fff', INK, 7); } line(g, [[790, 610], [790, 930]], 'rgba(255,255,255,.01)', 1); } tagT(g, 'వెన్నెముక', 790, 1060, null, null, '#fff', pk(t, 1.13), 58); arrT(g, 440, 700, 620, 700, '#e01b1b', 34, ez((t - 0.73) / .4)); }, items: [sayT('ఇవే వెన్నెముక!', 0, 5.5, 0.63, '#8338ec')] });
}

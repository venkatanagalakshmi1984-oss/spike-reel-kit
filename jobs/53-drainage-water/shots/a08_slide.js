// The water slides down by itself!
import { Wd, art, at, dropT, flatT, lerp, line, sayT } from './drain.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.17 rush 1.17
  return art(stage, dur, { bg: g => flatT(g, '#e3f3da', '#5d9a63'), fg: (g, t) => { line(g, [[60, 560], [300, 560], [860, 1060], [1060, 1060]], INK, 76); line(g, [[60, 560], [300, 560], [860, 1060], [1060, 1060]], '#ffb703', 50); for (let i = 0; i < 4; i++) { const q = ((t - -0.03) * .55 + i * .27) % 1.1; let x, y, r = 0; if (q < .2) { x = lerp(60, 300, q / .2); y = 480; } else if (q < .8) { const u = (q - .2) / .6; x = lerp(300, 860, u * u * .4 + u * .6); y = lerp(480, 980, u * u * .4 + u * .6); r = .5; } else { x = lerp(860, 1120, (q - .8) / .3); y = 980; } at(g, x + (r ? 40 : 0), y - 10, 1, () => dropT(g, 0, 0, 56, '#3aa0ea', 'h'), r); } for (const X of [120, 860]) line(g, [[X, X < 300 ? 600 : 1090], [X, 1220]], INK, 30); }, items: [sayT('వాటంతట అవే జారతాయి!', 0, 5.5, 0.47, '#1f9d4d')] });
}

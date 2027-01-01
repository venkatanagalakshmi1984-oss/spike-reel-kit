// What if the oil suddenly bursts up?
import { Wd, arrT, art, boom, ez, faceT, flatT, lerp, look, sayT, seaW } from './seaoil.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.47 rush 1.27 boom 1.57
  return art(stage, dur, { bg: g => flatT(g, '#ffd0c4', '#b3261e'), fg: (g, t) => look(g, 540, lerp(1900, 1240, ez((t - 0.77) / 1)), 1.0, () => { const u = lerp(2000, 960, ez((t - 0.87) / .95)); seaW(g, t, { riser: 905, hole: 2120, cas: 1700, cem: 1, up: u }); faceT(g, 540, u + 60, 36, 'a'); for (const X of [400, 680]) arrT(g, X, u + 360, X, u + 90, '#e01b1b', 34, ez((t - 0.97) / .4)); }), items: [sayT('ఒక్కసారిగా తన్నుకొస్తే?', 0, 5.5, 0.47, '#e01b1b')], shake: [[1.27, .06], [1.57, .06]] });
}

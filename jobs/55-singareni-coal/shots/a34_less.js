// Only then the weight on the people's side becomes less!
import { Wd, arrT, art, ez, faceW, lerp, look, pk, sayT, tagT, tickT } from './coal.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.87 whoosh 1.87 ding 2.27
  return art(stage, dur, { fg: (g, t) => { look(g, 440, 800, 1, () => { const u = ez((t - 1.67) / .5); faceW(g, t, { fx: 1010, sx: 600, man: 'h', arms: u > .5 ? 'up' : 'down', back: 1 }); arrT(g, 620, 330, 620, lerp(590, 470, u), '#e01b1b', lerp(80, 26, u), pk(t, 0.27)); tagT(g, 'బరువు', 360, 420, null, null, '#e01b1b', pk(t, 0.47, 1.87) * 1, 66); tagT(g, 'బరువు తగ్గింది', 330, 420, null, null, '#1f9d4d', pk(t, 1.91), 60); tickT(g, 800, 420, 74, pk(t, 2.17)); }, 800); }, items: [sayT('మనుషుల వైపు బరువు తక్కువ!', 0, 5.5, 0.87, '#1f9d4d')] });
}

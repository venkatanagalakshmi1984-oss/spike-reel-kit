// Have you been there? Tell us in the comments.
import { Wd, art, commT, landT, personD, pk, qT, sayT, statT } from './statue.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 pop 1.23
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { statT(g, 360, 1190, .88); personD(g, 790, 1200, 440, 'guy', 'h', 'up'); qT(g, 850, 540, 110, pk(t, 0.48, 1.13)); commT(g, 820, 560, pk(t, 1.16) * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('మీరు వెళ్ళారా?', 0, 5.5, 0.23, '#8338ec', { hide: 1.13 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 1.16, '#e01b1b')] });
}

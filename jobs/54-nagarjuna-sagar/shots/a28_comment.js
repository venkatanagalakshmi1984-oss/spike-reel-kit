// Have you seen the Sagar gates open? Tell us in the comments!
import { Wd, art, commT, frontT, personD, pk, qT, sayT } from './sagar.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.53 pop 2.13
  return art(stage, dur, { fg: (g, t) => { frontT(g, t, { gt: 1, bank: 1 }); qT(g, 540, 520, 120, pk(t, 1.38, 2.03) * (1 + .05 * Math.sin(t * 9))); commT(g, 540, 510, pk(t, 2.07) * 1.1 * (1 + .06 * Math.sin(t * 12))); personD(g, 250, 1240, 380, 'pinni', 'h', 'up'); personD(g, 830, 1240, 380, 'tata', 'h', 'up'); }, items: [sayT('గేట్లు ఎత్తినప్పుడు చూశారా?', 0, 5.5, 0.83, '#8338ec', { hide: 2.03 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.07, '#e01b1b')] });
}

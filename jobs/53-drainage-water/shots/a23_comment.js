// Has the drainage in your street ever overflowed? Tell us in the comments!
import { MUD, Wd, art, cir, commT, ell, h1, personD, pk, qT, sayT, spipesT, streetT } from './drain.js';
export async function build({ dur = 3.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.83 pop 1.63 pop 2.43
  return art(stage, dur, { bg: g => streetT(g), fg: (g, t) => { spipesT(g, t); ell(g, 410, 650, 90, 22, '#2f3239', 11); for (let i = 0; i < 8; i++) { const q = (i / 8 + t * 1.2) % 1; cir(g, 410 + (h1(i) - .5) * 200 * q, 640 - Math.sin(q * 3.1) * 130, 18, MUD, 7); } personD(g, 760, 640, 300, 'babai', 'o', 'up'); qT(g, 540, 1090, 130, pk(t, 1.53, 2.39) * (1 + .05 * Math.sin(t * 9))); commT(g, 540, 1080, pk(t, 2.43) * 1.2 * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('ఎప్పుడైనా పొంగిందా?', 0, 5.5, 1.13, '#8338ec', { hide: 2.37 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.41, '#e01b1b')] });
}

// How many feet is the borewell in your village? Tell us.
import { Wd, art, boreW, commT, look, pk, qT, rig, rulT, sayT } from './bore.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.13 pop 2.23
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 760, .62, () => { boreW(g, t, { hole: 1790, cas: 424, rig: 1, fill: 1690 }); rulT(g, 670); }); qT(g, 250, 560, 110, pk(t, 1.23) * (1 + .05 * Math.sin(t * 9))); commT(g, 820, 480, pk(t, 2.23) * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('మీ ఊరిలో ఎన్ని అడుగులు?', 0, 5.5, 0.13, '#8338ec', { hide: 2.19 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.23, '#e01b1b')] });
}

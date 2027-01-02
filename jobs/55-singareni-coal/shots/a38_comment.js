// Does anyone in your home work at Singareni? Tell us in the comments!
import { Wd, art, commT, heartT, personD, pk, roomT, sayT, workT } from './coal.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.67 pop 2.77
  return art(stage, dur, { bg: g => roomT(g, '#d9f2dc', 1180), fg: (g, t) => { const c = t > 2.65; personD(g, 180, 1215, 430, 'amma', 'h', 'down'); workT(g, 500, 1215, 540, 'h', c ? 'up' : 'open'); personD(g, 745, 1215, 310, 'kid', 'h', 'up'); personD(g, 925, 1215, 430, 'tata', 'h', 'down'); if (!c) { heartT(g, 500, 470, 80, pk(t, 0.97) * (1 + .07 * Math.sin(t * 10))); } commT(g, 500, 465, 1.1 * pk(t, 2.71) * (1 + .05 * Math.sin(t * 12))); }, items: [sayT('మీ ఇంట్లో ఎవరైనా ఉన్నారా?', 0, 5.5, 0.57, '#2f7fd0', { hide: 2.65 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.69, '#e01b1b')] });
}

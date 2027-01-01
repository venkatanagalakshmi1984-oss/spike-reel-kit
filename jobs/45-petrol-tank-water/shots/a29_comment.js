// Has your vehicle ever stopped like this? Tell us in a comment.
import { Wd, art, cir, commT, flatT, pk, qT, ridT, sayT } from './fuel.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.13 pop 1.73
  return art(stage, dur, { bg: g => flatT(g, '#bfe6ff', '#3f86c8'), fg: (g, t) => { ridT(g, 540, 1180, 1.05, 'guy', 's', { c: '#1f9d4d' }); for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; cir(g, 260 - q * 110, 1120 - q * 170, 22 + q * 40, 'rgba(90,96,104,' + (.7 * (1 - q)) + ')', 0); } commT(g, 810, 560, pk(t, 1.73) * (1 + .06 * Math.sin(t * 12))); qT(g, 300, 520, 90, pk(t, 0.43)); }, items: [sayT('మీ బండి ఆగిందా?', 0, 5.5, 0.13, '#8338ec', { hide: 1.69 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 1.73, '#e01b1b')] });
}

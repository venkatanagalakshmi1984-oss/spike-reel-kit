// Have you gone to Manali to see the snow? Tell us in the comments!
import { Wd, art, cir, commT, faceT, mountT, personD, pk, qT, sayT, snowT } from './atal.js';
export async function build({ dur = 3.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.57 pop 2.57
  return art(stage, dur, { bg: g => mountT(g), fg: (g, t) => { personD(g, 250, 1230, 420, 'pinni', 'h', 'up'); personD(g, 830, 1230, 440, 'babai', 'h', 'up'); cir(g, 540, 1130, 100, '#f8fbfd', 15); cir(g, 540, 980, 72, '#f8fbfd', 15); faceT(g, 540, 976, 44, 'h'); snowT(g, t * 1.4, 70); qT(g, 540, 680, 130, pk(t, 1.47, 2.49) * (1 + .05 * Math.sin(t * 9))); commT(g, 540, 660, pk(t, 2.53) * 1.2 * (1 + .06 * Math.sin(t * 12))); }, items: [sayT('మనాలి వెళ్ళారా?', 0, 5.5, 1.27, '#8338ec', { hide: 2.47 }), sayT('కామెంట్‌లో చెప్పండి!', 0, 5.5, 2.51, '#e01b1b')] });
}

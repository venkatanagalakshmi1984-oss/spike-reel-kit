// This way the mountain carries itself!
import { Wd, art, carT, cir, faceT, line, mountT, pk, sayT, snowT } from './atal.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 ding 1.63
  return art(stage, dur, { bg: g => mountT(g), fg: (g, t) => { faceT(g, 540, 800, 130, t > 0.33 ? 'h' : '-'); for (const s of [-1, 1]) { const X = 540 + s * 300, b = Math.sin(t * 8) * 10; for (const [C, w] of [[INK, 62], ['#a19a94', 38]]) line(g, [[540 + s * 210, 870], [X + s * 40, 850, X + s * 20, 700 + b]], C, w * pk(t, 0.43) + .01); cir(g, X + s * 20, 680 + b, 46 * pk(t, 0.43) + .01, '#a19a94', 13); } carT(g, 200 + t * 200, 1146, .46, '#2f7fd0'); snowT(g, t, 26); }, items: [sayT('కొండే మోసుకుంటుంది!', 0, 5.5, 0.73, '#1f9d4d')] });
}

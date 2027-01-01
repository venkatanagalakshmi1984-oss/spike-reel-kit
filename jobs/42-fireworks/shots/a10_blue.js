// The hardest one is blue!
import { Wd, art, at, boom, bursT, cir, faceT, nightT, pk, sayT, txtT } from './fire.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.83 boom 1.53
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { bursT(g, 540, 690, 330, t - 1.51, '#4aa3ff', 'ball', 60, 4); at(g, 540, 690, pk(t, 1.53), () => faceT(g, 0, 0, 130, '-')); for (let i = 0; i < 3; i++) cir(g, 380 + i * 160, 1060, 54 * pk(t, 0.83 + i * .08) + .01, '#e01b1b', 14); if (t > 1.03) for (let i = 0; i < 3; i++) txtT(g, '!', 380 + i * 160, 1066, 84, '#fff'); }, items: [sayT('అన్నిటికంటే కష్టం?', 0, 5.5, 0.33, '#8338ec', { hide: 1.47 }), sayT('నీలం!', 0, 5.5, 1.51, '#2f7fd0')] });
}

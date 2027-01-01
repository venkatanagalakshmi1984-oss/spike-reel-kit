// Step four: the real magic!
import { Wd, art, cir, flatT, h1, pk, sayT, starT, tubT } from './mine.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 ding 1.57
  return art(stage, dur, { bg: g => flatT(g, '#3d2a78', '#130a30'), fg: (g, t) => { tubT(g, 540, 1120, 520, 520, .7, '#35c6b4', t, () => { for (let i = 0; i < 9; i++) { const q = (h1(i) + t * .6) % 1; cir(g, 330 + h1(i + 4) * 420, 1110 - q * 340, 12 + h1(i) * 12, 'rgba(255,255,255,.5)', 0); } }); for (let i = 0; i < 9; i++) { const a = i * .7 + t * .8; starT(g, 540 + Math.cos(a) * (300 + (i % 3) * 50), 720 + Math.sin(a) * 260, 26 + (i % 3) * 16, pk(t, 1.47) * (.7 + .3 * Math.sin(t * 8 + i))); } }, items: [sayT('4. అసలు మాయ!', 0, 5.5, 0.27, '#e01b1b')] });
}

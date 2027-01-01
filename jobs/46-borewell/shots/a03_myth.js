// First a big wrong belief.
import { Wd, art, at, cir, ell, headD, personD, pk, poly, roomT, sayT, wavT } from './bore.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 pop 1.13
  return art(stage, dur, { bg: g => roomT(g, '#d9ecff', 1120), fg: (g, t) => { personD(g, 330, 1200, 640, 'babai', 'h', 'open'); at(g, 730, 600, pk(t, 0.63), () => { for (const [x, y, r] of [[-190, 190, 30], [-250, 250, 18]]) cir(g, x, y, r, '#fff', 10); ell(g, 0, 0, 290, 200, '#fff', 15); g.save(); g.beginPath(); g.ellipse(0, 0, 276, 186, 0, 0, 7); g.clip(); g.fillStyle = '#a9713d'; g.fillRect(-300, -200, 600, 400); wavT(g, -300, 300, -20, t, '#2f8fd6', 110, 12); at(g, 20, -30, .5, () => { poly(g, [[-160, 0], [160, 0], [110, 70], [-110, 70]], '#8a4a22', 16); headD(g, 0, -80, 70, 'babai', 'h'); }); g.restore(); }); }, items: [sayT('పెద్ద అపోహ!', 0, 5.5, 0.73, '#e01b1b')] });
}

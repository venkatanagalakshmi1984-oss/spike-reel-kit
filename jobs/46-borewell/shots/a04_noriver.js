// There is no river under the ground.
import { Wd, art, boom, boreW, crossT, look, pk, rr, sayT, wavT } from './bore.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.10 boom 1.05
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 300, .95, () => { boreW(g, t, { wet: 0 }); rr(g, -500, 380, 2200, 260, 120, '#2b1c10', INK, 14); g.save(); g.beginPath(); g.roundRect(-500, 380, 2200, 260, 120); g.clip(); wavT(g, -500, 1700, 460, t, '#2f8fd6', 300, 16); g.restore(); }); crossT(g, 540, 950, 190, pk(t, 1.00)); }, items: [sayT('భూమి కింద నది ఉండదు', 0, 5.5, 0.10, '#2f7fd0')], shake: [1.05] });
}

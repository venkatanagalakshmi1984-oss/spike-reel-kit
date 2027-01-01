// However much the water pushes, this wall is too heavy to move.
import { Wd, arrT, art, boom, dropT, ez, pk, sayT, sideT, tagT } from './sagar.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.40 rush 1.10 boom 2.60
  return art(stage, dur, { fg: (g, t) => { sideT(g, t, { m: t > 2.00 ? 'j' : '-' }); const f = t < 1.90; for (let i = 0; i < 3; i++) dropT(g, 330 - Math.abs(Math.sin(t * 6 + i)) * (f ? 130 : 20), 640 + i * 170, 78, '#8fd6fb', f ? 'a' : 's'); arrT(g, 740, 640, 740, 1040, '#e01b1b', 54, ez((t - 2.30) / .4)); tagT(g, 'బరువు', 850, 560, 750, 660, '#e01b1b', pk(t, 2.50), 72); }, items: [sayT('ఎంత తోసినా కదలదు!', 0, 5.5, 1.90, '#1f9d4d')], shake: [[2.65, .05]] });
}

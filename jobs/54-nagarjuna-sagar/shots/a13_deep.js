// The deeper the water, the harder it pushes.
import { Wd, arrT, art, boom, ez, pk, sayT, sideT, tagT } from './sagar.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 1.00 rush 2.00 boom 2.70
  return art(stage, dur, { fg: (g, t) => { sideT(g, t, { m: t > 2.10 ? 'a' : '-' }); for (let i = 0; i < 5; i++) { const L = 70 + i * 82, p = 1 + .06 * Math.sin(t * 12 + i); arrT(g, 528 - L * p, 560 + i * 128, 528, 560 + i * 128, ['#ffe98a', '#ffd23c', '#ffb020', '#ff8a1a', '#e01b1b'][i], 22 + i * 9, ez((t - 0.80 - i * .3) / .3)); } tagT(g, 'తక్కువ', 210, 540, null, null, '#fff', pk(t, 1.10), 56); tagT(g, 'ఎక్కువ!', 860, 760, null, null, '#e01b1b', pk(t, 2.20), 72); }, items: [sayT('లోతుకి వెళ్తే గట్టిగా!', 0, 5.5, 1.90, '#e01b1b')], shake: [[2.70, .05]] });
}

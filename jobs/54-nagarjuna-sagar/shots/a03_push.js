// So much water pushing: why doesn't it fall?
import { Wd, arrT, art, pk, qT, sayT, sideT, tagT } from './sagar.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.30 rush 1.00 pop 2.10
  return art(stage, dur, { fg: (g, t) => { const s = Math.sin(t * 26) * 3; g.save(); g.translate(s, 0); sideT(g, t, { m: t > 1.60 ? 'o' : '-' }); g.restore(); for (let i = 0; i < 4; i++) { const X = 110 + ((t * 1.6 + i * .25) % 1) * 90; arrT(g, X, 600 + i * 140, X + 270, 600 + i * 140, '#ffd23c', 40, pk(t, 0.20 + i * .1)); } qT(g, 860, 520, 110, pk(t, 2.00)); tagT(g, 'నీళ్ళు', 240, 480, null, null, '#fff', pk(t, 0.50), 64); }, items: [sayT('ఎందుకు పడిపోదు?', 0, 5.5, 1.80, '#8338ec')] });
}

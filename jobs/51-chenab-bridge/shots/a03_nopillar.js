// With no pillar below, how does it stand in the middle?
import { Wd, art, at, bridgeT, crossT, gorgeT, pk, qT, railT, rr, sayT } from './chenab.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.50 pop 2.20
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); railT(g, 560 + t * 20, 546, .5, { n: 2, m: t > 1.00 ? 'o' : 'h' }); const k = pk(t, 0.50); at(g, 540, 1000, k, () => { g.setLineDash([26, 20]); rr(g, -56, -290, 112, 500, 8, 'rgba(255,255,255,.35)', '#e01b1b', 11); g.setLineDash([]); }); crossT(g, 540, 960, 100, pk(t, 0.90)); qT(g, 820, 1060, 100, pk(t, 2.10)); }, items: [sayT('స్తంభం లేదు!', 0, 5.5, 0.50, '#e01b1b', { hide: 2.00 }), sayT('ఎలా నిలబడింది?', 0, 5.5, 2.04, '#8338ec')] });
}

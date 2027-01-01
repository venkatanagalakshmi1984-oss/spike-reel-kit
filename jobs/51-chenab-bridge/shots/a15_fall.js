// Won't a half built arch fall?
import { Wd, archT, arrT, art, boom, ez, gorgeT, pk, qT, sayT } from './chenab.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.97 boom 2.07
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { const w = Math.sin(t * 7) * .02; for (const s of [0, 1]) { g.save(); const X = s ? 890 : 190; g.translate(X, 950); g.rotate((s ? -1 : 1) * (Math.abs(w) + .03)); g.translate(-X, -950); archT(g, s ? 0 : .74, s ? .74 : 0); g.restore(); } arrT(g, 440, 750, 440, 930, '#e01b1b', 34, ez((t - 1.77) / .3)); arrT(g, 640, 750, 640, 930, '#e01b1b', 34, ez((t - 1.77) / .3)); qT(g, 540, 480, 110, pk(t, 1.87) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('పడిపోదా?', 0, 5.5, 1.87, '#8338ec')] });
}

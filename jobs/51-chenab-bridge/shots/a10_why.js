// Why an arch? When the train presses down...
import { Wd, archT, arrT, art, boom, deckT, ez, gorgeT, lerp, railT, sayT } from './chenab.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.53 boom 2.13
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { const p = t > 1.93 ? Math.sin((t - 1.93) * 9) * 5 * Math.exp(-(t - 1.93) * 2) : 0; g.translate(0, p); archT(g); deckT(g); railT(g, lerp(-250, 610, ez((t - 0.53) / 1.2)), 546, .5, { n: 2, m: 'h' }); g.translate(0, -p); for (const X of [400, 540, 680]) arrT(g, X, 330, X, 460, '#e01b1b', 36, ez((t - 1.93) / .3)); }, items: [sayT('వంపు ఎందుకు?', 0, 5.5, 0.23, '#8338ec', { hide: 1.63 }), sayT('రైలు బరువు కిందకి...', 0, 5.5, 1.67, '#e01b1b')] });
}

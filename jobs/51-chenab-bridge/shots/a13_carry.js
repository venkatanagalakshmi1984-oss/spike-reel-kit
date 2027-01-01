// All the material went on those ropes!
import { Wd, art, ez, gorgeT, lerp, personD, ropeT, sayT } from './chenab.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.20 ding 1.40
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { ropeT(g, 1, lerp(140, 760, ez((t - 0.00) / 1.7)), 620 + Math.sin(t * 4) * 12, 1); personD(g, 130, 560, 130, 'guy', 'h', 'up', { body: '#ff8a1a' }); }, items: [sayT('సామాన్లు తాళ్ళ మీదే!', 0, 5.5, 0.20, '#2f7fd0')] });
}

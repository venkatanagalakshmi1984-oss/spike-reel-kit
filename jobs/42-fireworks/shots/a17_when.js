// Why does it burst only after it goes up?
import { Wd, arrT, art, ballT, ez, lerp, nightT, pk, qT, sayT } from './fire.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.33 pop 1.93
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { ballT(g, 380, lerp(1040, 620, ez((t - 0.13) / 1)), .95, 'o'); arrT(g, 620, 1100, 620, 560, '#ffd23c', 40, ez((t - 0.23) / .9)); qT(g, 840, 620, 130, pk(t, 1.63) * (1 + .05 * Math.sin(t * 9))); }, items: [sayT('పైకి వెళ్ళాకే ఎందుకు?', 0, 5.5, 1.13, '#8338ec')] });
}

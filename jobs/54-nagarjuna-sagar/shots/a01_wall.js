// A wall that stopped a whole big river!
import { Wd, art, boom, clamp01, ez, frontT, lerp, look, sayT } from './sagar.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.30 boom 1.60
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 800, lerp(1.25, 1, ez(t / 1.6)), () => frontT(g, t, { gt: clamp01((t - 0.30) / .8) }), 800); }, items: [sayT('నదినే ఆపేసిన గోడ!', 0, 5.5, 0.20, '#e01b1b')], shake: [1.65] });
}

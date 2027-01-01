// There is a big journey under the ground!
import { Wd, arrT, art, clamp01, dropT, ez, lerp, look, pk, sayT, spipesT, streetT } from './drain.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.17 rush 0.77 pop 1.57
  return art(stage, dur, { fg: (g, t) => { look(g, 540, lerp(400, 800, ez((t - 0.07) / 1)), 1, () => { streetT(g, t); spipesT(g, t); }, 800); dropT(g, lerp(120, 960, clamp01((t - 0.77) / 1.8)), lerp(840, 945, clamp01((t - 0.77) / 1.8)), 46 * pk(t, 0.67), '#8f8b4a', 'h'); arrT(g, 250, 1080, 810, 1150, '#ffd23c', 38, ez((t - 1.07) / .8)); }, items: [sayT('భూమి కింద పెద్ద ప్రయాణం!', 0, 5.5, 0.27, '#2f7fd0')] });
}

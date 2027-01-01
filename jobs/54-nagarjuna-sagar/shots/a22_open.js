// If the water is too much, they lift the gates.
import { Wd, arrT, art, clamp01, ez, frontT, look, sayT } from './sagar.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.07 rush 1.57
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 800, 1.1, () => frontT(g, t, { gt: clamp01((t - 0.87) / .9) }), 800); arrT(g, 540, 1030, 540, 860, '#ffd23c', 44, t < 1.47 ? ez((t - 0.57) / .3) : 0); }, items: [sayT('గేట్లు ఎత్తేస్తారు!', 0, 5.5, 0.87, '#1f9d4d')], shake: [[1.27, .04]] });
}

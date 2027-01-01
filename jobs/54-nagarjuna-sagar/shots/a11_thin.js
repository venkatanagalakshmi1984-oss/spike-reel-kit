// The wall is thin on top and very wide below.
import { Wd, arrT, art, ez, pk, sayT, sideT, tagT } from './sagar.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.97 pop 2.47
  return art(stage, dur, { fg: (g, t) => { sideT(g, t, { m: 'h' }); const a = ez((t - 0.77) / .3), b = ez((t - 2.07) / .5); arrT(g, 420, 470, 536, 470, '#e01b1b', 28, a); arrT(g, 790, 470, 660, 470, '#e01b1b', 28, a); tagT(g, 'సన్నం', 870, 470, null, null, '#fff', pk(t, 0.87), 64); arrT(g, 715, 1060, 545, 1060, '#ffd23c', 34, b); arrT(g, 715, 1060, 880, 1060, '#ffd23c', 34, b); tagT(g, 'చాలా వెడల్పు', 320, 960, 560, 1040, '#fff', pk(t, 2.37), 62); }, items: [sayT('పైన సన్నం, కింద వెడల్పు', 0, 5.5, 1.47, '#2f7fd0')] });
}

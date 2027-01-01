// A shining gold bar is ready!
import { Wd, art, barT, boom, flatT, pk, sayT, starT } from './mine.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.17 boom 1.27
  return art(stage, dur, { bg: g => flatT(g, '#fff3b0', '#e39a1e'), fg: (g, t) => { barT(g, 520, 820, 1.5 * pk(t, 0.07)); for (const [x, y, r, a] of [[220, 600, 80, 0.27], [880, 640, 96, 0.47], [700, 560, 54, 0.67], [300, 1040, 60, 0.87]]) starT(g, x, y, r, pk(t, a) * (.8 + .2 * Math.sin(t * 9 + x))); }, items: [sayT('బంగారు కడ్డీ రెడీ!', 0, 5.5, 0.57, '#1f9d4d')], shake: [1.27] });
}

// With air pressure the hammer keeps hitting.
import { Wd, art, boom, boomT, boreW, cir, h1, look, pk, sayT, tagT } from './bore.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.17 boom 1.77 boom 2.07 boom 2.37
  return art(stage, dur, { fg: (g, t) => look(g, 540, 800, 1.5, () => { const on = t > 1.17; boreW(g, t, { hole: 1006, tool: 1000, air: 1, hit: on }); if (on) for (let i = 0; i < 8; i++) { const a = (i - 3.5) * .36, q = (t * 3.3 + h1(i)) % 1; cir(g, 540 + Math.sin(a) * (40 + q * 60), 1000 - q * 46, 9 * (1 - q) + 3, '#ffd23c', 4); } tagT(g, 'గాలి ఒత్తిడి', 715, 560, 556, 600, '#2f7fd0', pk(t, 0.17), 46); tagT(g, 'సుత్తి', 720, 800, 572, 800, '#fff', pk(t, 1.37), 50); if (on) boomT(g, 'టక్!', 350, 960, 70, .8 + .2 * Math.sin(t * 24)); }), items: [sayT('టక్ టక్ టక్!', 0, 5.5, 1.67, '#e01b1b', { pulse: [.04, 20] })], shake: [[1.77, .04], [2.17, .04], [2.57, .04]] });
}

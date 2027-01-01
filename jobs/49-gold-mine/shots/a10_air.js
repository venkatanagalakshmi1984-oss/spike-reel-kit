// So they keep pumping air from above.
import { Wd, arrT, art, fanT, line, look, mineW, pk, sayT, tagT, workT } from './mine.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.87 ding 2.17
  return art(stage, dur, { fg: (g, t) => { look(g, 560, 180, .92, () => { mineW(g, t, { lift: 540, duct: 470 }); fanT(g, 420, -90, .8, t); for (let i = 0; i < 6; i++) { const q = (i / 6 + t * .9) % 1; arrT(g, 420, -20 + q * 380, 420, 50 + q * 380, '#2f7fd0', 15, 1); } for (let i = 0; i < 4; i++) { const q = (i / 4 + t * .8) % 1; line(g, [[450 + q * 520, 460], [500 + q * 520, 452, 540 + q * 520, 462]], '#8fe3ff', 11); } for (const X of [650, 860]) workT(g, X, 534, 120, 'h', 'up'); tagT(g, 'గాలి', 760, 150, 446, 190, '#2f7fd0', pk(t, 1.17), 64); }, 760); }, items: [sayT('పైనుంచి గాలి పంపుతారు', 0, 5.5, 0.67, '#2f7fd0')] });
}

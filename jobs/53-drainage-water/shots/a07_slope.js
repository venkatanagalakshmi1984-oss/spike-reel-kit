// The pipes are laid with a little slope.
import { MUD, Wd, arrT, art, ez, line, pk, sayT, soilT, tagT, wpipeT } from './drain.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 whoosh 1.27
  return art(stage, dur, { bg: g => soilT(g, 0, 0, 1080, 1920, '#a9713d', '#54351c', 3), fg: (g, t) => { const k = ez((t - 1.17) / .6), a = 200 * k; g.setLineDash([30, 24]); line(g, [[60, 680], [1020, 680]], '#fff', 9); g.setLineDash([]); wpipeT(g, [[-60, 680], [1140, 680 + a * 1.2]], 150, MUD, t, k); tagT(g, 'ఎత్తు', 200, 530, null, null, '#fff', pk(t, 1.47), 66); tagT(g, 'పల్లం', 870, 1060, null, null, '#fff', pk(t, 1.67), 66); arrT(g, 330, 930, 630, 992, '#ffd23c', 40, k); }, items: [sayT('కొంచెం వాలుగా!', 0, 5.5, 1.27, '#e01b1b')] });
}

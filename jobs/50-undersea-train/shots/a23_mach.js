// After the work, what about those machines? Some were not brought out.
import { Wd, arrT, art, boom, crossT, ez, look, pk, qT, sayT, seaW, tagT, tbmT } from './utrain.js';
export async function build({ dur = 4.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 2.13 boom 3.83
  return art(stage, dur, { fg: (g, t) => { look(g, 500, 1060, 1.25, () => { seaW(g, t, { tun: 1, x1: 640 }); tbmT(g, 720, 1110, .95, t, { m: t > 3.73 ? 's' : t > 2.03 ? 'o' : 'h' }); }, 800); qT(g, 880, 480, 100, pk(t, 2.13, 3.73)); crossT(g, 300, 850, 110, pk(t, 3.78)); if (t > 3.03) arrT(g, 480, 640, 180, 640, '#ffd23c', 36, ez((t - 3.13) / .4)); tagT(g, 'బయటికి', 330, 560, null, null, '#fff', pk(t, 3.33), 58); }, items: [sayT('మెషిన్ల సంగతి?', 0, 5.5, 1.73, '#8338ec', { hide: 2.93 }), sayT('బయటికి తేలేదు!', 0, 5.5, 2.97, '#e01b1b')], shake: [3.88] });
}

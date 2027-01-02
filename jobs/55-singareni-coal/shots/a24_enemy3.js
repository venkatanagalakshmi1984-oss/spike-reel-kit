// Third enemy: the place where the coal is cut!
import { FY, Wd, art, boom, ez, face, faceW, lerp, look, rr, sayT, workT } from './coal.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.47
  return art(stage, dur, { fg: (g, t) => { look(g, 560, 800, lerp(1, 1.1, ez((t - 0.27) / 2)), () => { faceW(g, t, { fx: 640, face: t > 1.37 ? 'a' : null }); workT(g, 250, FY - 4, 420, t > 1.37 ? 'o' : '-', 'hold'); g.setLineDash([36, 26]); if (Math.floor(t * 5) % 2 && t > 1.37) { rr(g, 430, 640, 420, 480, 30, null, '#ffd23c', 17); } g.setLineDash([]); }, 800); }, items: [sayT('శత్రువు 3: బొగ్గు తీసే చోటు!', 0, 5.5, 0.37, '#e01b1b')], shake: [1.47] });
}

// There are no lumps of gold under the ground.
import { Wd, art, boom, crossT, nugT, pk, rockT, sayT } from './mine.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.23 boom 2.08
  return art(stage, dur, { bg: g => rockT(g, 0, 0, 1080, 1920, '#8f8a86', '#3c3f47', 4), fg: (g, t) => { for (const [i, x, y, k] of [[0, 300, 560, 2], [1, 740, 700, 2.3], [2, 360, 1000, 2.1]]) nugT(g, x, y, k * pk(t, 0.93 + i * .12), i * .4); crossT(g, 540, 780, 210, pk(t, 2.01)); }, items: [sayT('బంగారు ముద్దలు ఉండవు!', 0, 5.5, 1.23, '#e01b1b')], shake: [2.08] });
}

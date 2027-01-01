// Like, subscribe, bell.
import { Wd, askT, carT, lerp, mountT, sayT, snowT } from './atal.js';
export async function build({ dur = 5.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.57
  return askT(stage, dur, [2.69, 3.25, 3.65, 3.93], { bg: g => mountT(g), fg: (g, t) => { carT(g, lerp(-100, 1100, t / 5), 1146, .46, '#e63946'); snowT(g, t, 40); }, items: [sayT('కొండ లోపలి రహస్యాలు రోజూ!', 0, 5.5, 0.57, '#e01b1b')] });
}

// If you like it: like, subscribe, bell.
import { Wd, askT, boom, bursT, nightT, sayT } from './fire.js';
export async function build({ dur = 3.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.33
  return askT(stage, dur, [0.55, 1.33, 1.79, 2.33], { bg: g => nightT(g), fg: (g, t) => { for (let i = 0; i < 5; i++) bursT(g, 180 + (i * 290) % 800, 420 + (i % 3) * 170, 190, (t - i * .5) % 2.6, ['#ff3b3b', '#4be05a', '#4aa3ff', '#ffd23c', '#ff4d6d'][i], 'ball', 36, 2); }, items: [sayT('రోజూ కొత్త విషయాలు!', 0, 5.5, 0.23, '#e01b1b')] });
}

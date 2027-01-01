// In the big shows there is a round ball.
import { Wd, art, ballT, bursT, nightT, pk, sayT } from './fire.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.53 ding 2.23
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { bursT(g, 230, 480, 170, t - 0.23, '#ff3b3b', 'ball', 36, 4); bursT(g, 860, 520, 190, t - 0.63, '#4be05a', 'ball', 36, 4); ballT(g, 540, 850, 1.9 * pk(t, 1.43), 'h', .05 * Math.sin(t * 4)); }, items: [sayT('పెద్ద షోలలో ఒక బంతి!', 0, 5.5, 1.23, '#2f7fd0')] });
}

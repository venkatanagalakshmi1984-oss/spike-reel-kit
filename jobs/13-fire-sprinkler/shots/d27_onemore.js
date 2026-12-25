// Inko vishayam: one more thing!
import { Wd, bulb2, flat, say, show } from './sprink.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e3d5ff', '#a184e8'], cam: [2.9, 9.2, 8.6], who: [['guy', 0, 3.2, 'happy up open ONE']], items: [{ o: bulb2(1.2), at: [1.15, 4.0, 1.2], pop: 0.20, sway: [.1, 9] }, say('ONE MORE!', -.1, 5.5, 0.30, '#ffd23c')] });
}

// Mundu em teesukuntaaru: what will you take first, she runs with the TV and gold.
import { HOLD, Wd, card2, flat, say, show } from './holmes.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [2.9, 9.4, 8.6], who: [['pinni', 0, 3.1, [[0, 'shock worried open HOLD +sweat'], [0.80, 'wide worried shout OPEN +sweat']], { z: 1.0, jit: .03, bob: .14, f: 14 }]], items: [{ o: card2('GOLD?', 1.4, '#ffd23c'), at: [-.92, 4.35, 1.2], pop: 0.22, rot: .1, sway: [.06, 9] }, { o: card2('CASH?', 1.4, '#9be8b0'), at: [.92, 4.35, 1.2], pop: 0.70, rot: -.1, sway: [.06, 8] }, say('WHAT FIRST?', 0, 5.55, 0.26, '#1c1612')] });
}

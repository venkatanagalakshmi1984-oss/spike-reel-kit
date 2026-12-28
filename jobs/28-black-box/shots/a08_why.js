// Naarinja enduku: why orange.
import { Wd, bbP, flat, say, show } from './bbox.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.4, 8.6], items: [{ o: bbP(3.2, 'happy'), at: [0, 2.8, .5], sway: [.05, 6] }, say('WHY ORANGE?', 0, 5.6, 0.23, '#ffd23c')] });
}

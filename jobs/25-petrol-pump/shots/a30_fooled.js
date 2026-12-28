// Paapam pipe mosapotundi: poor pipe is fooled.
import { Wd, flat, nozP, say, show } from './pump.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8fa0b3', '#4a5a6e'], cam: [3.0, 9.4, 8.4], items: [{ o: nozP(3.1, 'sad'), at: [0, 2.9, .5], sway: [.04, 4] }, say('POOR PIPE, FOOLED!', 0, 5.6, 0.76, '#ffd23c')] });
}

// Idi railuki raalla parupu: this is a stone mattress for the train.
import { Wd, bedS, flat, say, show, trainS, zzz } from './rail.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.6, 8.5], items: [{ o: bedS(3.7), at: [0, 2.0, .4] }, { o: trainS(2.9, 'sleepy'), at: [.2, 3.05, .7], bob: [.05, 4] }, { o: zzz(.9), at: [1.2, 4.3, .9], pop: 0.53 }, say('STONE MATTRESS', 0, 5.6, 1.11, '#ffd23c')] });
}

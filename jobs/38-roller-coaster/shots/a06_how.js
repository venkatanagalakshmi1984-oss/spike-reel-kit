// Mari elaa veltundi: then how does it go.
import { Wd, bigCar, markQ, say, show, skyS } from './coaster.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st, '#8fd6a0', '#eaffdf'), cam: [3.0, 9.4, 8.3], items: [{ o: bigCar(2.7, [['guy', 'w'], ['pinni', 'w']]), at: [0, 2.8, .4] }, { o: markQ(), at: [-.9, 4.6, .9], pop: 0.20, bob: [.1, 6] }, { o: markQ('#2f7fd0'), at: [.9, 4.6, .9], pop: 0.40, bob: [.1, 7] }, say('THEN HOW DOES IT GO?', 0, 5.75, 0.40, '#e01b1b')] });
}

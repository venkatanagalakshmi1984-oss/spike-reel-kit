// Mari talakindulainappudu enduku padam: so why do we not fall when upside down.
import { T, Wd, bigCar, markQ, say, show, skyS } from './coaster.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st, '#8fd6a0', '#eaffdf'), cam: [3.0, 9.5, 8.3], items: [{ o: bigCar(2.8, [['guy', 'w', 0], ['pinni', 'w', 0]]), at: [0, 3.9, .5], rot: Math.PI, sway: [.05, 5] }, { o: markQ(), at: [-1.2, 2.55, .9], pop: 1.33, bob: [.1, 6] }, { o: markQ('#2f7fd0'), at: [1.2, 2.55, .9], pop: 1.53, bob: [.1, 7] }, say('WHY DON\'T WE FALL?', 0, 5.75, 1.23, '#e01b1b')] });
}

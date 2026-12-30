// Pattaa daataavo oorukonu: cross the rail and I will not spare you.
import { T, Wd, flat, say, show, talk, wheelF } from './trn.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.4, 8.2], items: [{ o: wheelF(2.3, 'angry', 2), at: [.3, 2.8, .5], jit: .015 }, { o: talk('DON\'T CROSS!', 2.2), at: [-.45, 4.5, .9], pop: 0.15 }, say('"STAY ON THE RAIL!"', 0, 5.65, 0.70, '#e01b1b')], shake: [1.40] });
}

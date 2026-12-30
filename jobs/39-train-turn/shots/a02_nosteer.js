// Steering ledu: there is no steering wheel.
import { Wd, flat, redX, say, show, steerP } from './trn.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.2, 8.2], items: [{ o: steerP(2.8), at: [0, 3.1, .5], sway: [.3, 5] }, { o: redX(2.4), at: [0, 3.1, 1.0], pop: 0.60 }, say('NO STEERING!', 0, 5.6, 0.15, '#e01b1b')], shake: [0.65] });
}

// Like, subscribe, bell icon: buttons in front of the happy machine.
import { Wd, ending, tbmF } from './metro.js';
export async function build({ dur = 5.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = tbmF(3.6, 'happy'); b.userData.tick = t => b.userData.turn(-t);
  return ending(stage, dur, [0.69, 1.59, 2.03, 2.75], b, [0, 3.2, -3.4], ['babai', 'pinni', 'tata']);
}

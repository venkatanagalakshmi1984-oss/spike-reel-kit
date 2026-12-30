// Like, subscribe, bell icon: buttons in front of the happy step.
import { Wd, ending, stepG } from './esc.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = stepG(3.4, 'happy'); b.userData.tick = t => { b.rotation.z = .04 * Math.sin(t * 6); };
  return ending(stage, dur, [0.59, 1.35, 1.75, 2.25], b, [0, 3.4, -3.4], ['babai', 'pinni', 'tata']);
}

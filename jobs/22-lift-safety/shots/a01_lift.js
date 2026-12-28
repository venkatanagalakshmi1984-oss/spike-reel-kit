// Maa baabai lift ekkaadu: Baabai steps into the lift.
import { Wd, liftS, say, show } from './lift.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => liftS(st, '0'), cam: [2.9, 9.8, 9.0], who: [['babai', 0, 3.2, 'happy up grin wave', { z: 1.2, bob: .08 }]], items: [say('IN THE LIFT', 0, 4.75, 0.90, '#2f7fd0')] });
}

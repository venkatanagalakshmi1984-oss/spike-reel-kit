// Like, subscribe, bell icon: buttons in front of the happy note.
import { Wd, ending, noteC } from './note.js';
export async function build({ dur = 3.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = noteC(4.2, 'happy'); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.67, 1.23, 1.61, 2.07], b, [0, 3.0, -3.4], ['babai', 'pinni', 'tata']);
}

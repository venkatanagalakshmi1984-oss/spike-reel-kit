// Like, subscribe, bell icon: buttons in front of the happy ebook.
import { Wd, ending, phoneE } from './ebook.js';
export async function build({ dur = 4.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = phoneE(2.6, { mood: 'happy', t: 'EBOOK' }); b.userData.tick = t => { b.rotation.z = .05 * Math.sin(t * 5); };
  return ending(stage, dur, [0.63, 1.37, 1.79, 2.39], b, [0, 3.6, -3.4], ['babai', 'pinni', 'tata']);
}

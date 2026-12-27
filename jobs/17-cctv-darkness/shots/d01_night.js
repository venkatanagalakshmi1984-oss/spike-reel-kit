// Ardharaatri maa baabai: midnight; Baabai tiptoes through the dark room.
import { Wd, dark, say, show } from './cctv.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.8, 9], who: [['babai', -1.75, 3.0, 'wide smug tache PRAY', { z: 1.2, mv: [[0, dur, .2]], bob: .14, f: 11 }]], items: [say('12:00 AM', 0, 5.7, 0.08, '#1c1612')] });
}

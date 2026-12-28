// Mallee modati nunchi idi udyogamaa saapamaa: from the start again, is this a job or a curse.
import { Wd, flat, say, show } from './burjw.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [2.9, 9.6, 8.4], who: [['engineer', -.1, 3.2, [[0, 'sad worried sad hips +sweat'], [1.17, 'wide angry shout UP']], { z: 1.2, jit: .012 }]], items: [say('START AGAIN...', 0, 5.65, 0.12, '#1c1612', { hide: 1.17 }), say('A JOB OR A CURSE?', 0, 5.65, 1.25, '#e01b1b')], shake: [2.47] });
}

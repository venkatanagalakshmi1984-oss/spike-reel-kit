// Evaru choosaaru: he looks all around for who saw him.
import { WHO, Wd, highway, say, show } from './plate.js';
export async function build({ dur = 1.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => highway(st), cam: [2.9, 9.4, 8.6], who: [['mama', 0, 3.2, 'wide worried wavy THINK', { z: 1.3 }]], items: [say('WHO SAW ME?', 0, 5.6, 0.28, '#2f7fd0')] });
}

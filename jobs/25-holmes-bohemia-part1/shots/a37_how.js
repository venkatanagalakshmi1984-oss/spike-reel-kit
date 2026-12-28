// Watson adigaadu mari photo elaa vetukutaavu: so how will you find the photo.
import { Wd, baker, flat, say, show } from './holmes.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 8.9], who: [['watson', -.95, 2.9, [[0, 'dot up flat'], [1.37, 'wide worried open shrug']], { z: 1.2 }], ['holmes', .95, 3.1, 'half smug flat THINK', { z: 1.0 }]], items: [say('HOW TO FIND IT?', 0, 5.6, 1.85, '#2f7fd0')] });
}

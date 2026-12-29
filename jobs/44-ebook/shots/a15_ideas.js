// Vantalu, vyavasaayam, pillala kathalu, edainaa: cooking, farming, children's stories, anything.
import { Wd, cropP, fieldS, lionB, potR, say, show } from './ebook.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => fieldS(st), cam: [3.0, 9.7, 8.5], items: [{ o: potR(1.6), at: [-.95, 4.1, .5], pop: 0.07, hop: [.06, 7] }, { o: cropP(1.6), at: [.95, 4.0, .5], pop: 0.81, hop: [.06, 7] }, { o: lionB(1.8), at: [0, 2.45, .7], pop: 1.57, hop: [.06, 7] }, say('COOKING', 0, 5.8, 0.11, '#e01b1b', { hide: 0.77 }), say('FARMING', 0, 5.8, 0.81, '#1f9d4d', { hide: 1.53 }), say('KIDS\' STORIES', 0, 5.8, 1.57, '#8338ec', { hide: 2.47 }), say('ANYTHING!', 0, 5.8, 2.51, '#e01b1b')] });
}

// Manavalla perlu maatram marchipotaadu: but he forgets his grandchildren's names.
import { WHO, Wd, homeS, say, show, talk } from './note.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], who: [['tata', -1.05, 3.0, 'shock worried - THINK +sweat', { z: 1.0 }], ['guy', .3, 2.75, 'wide angry shout hips', { z: 1.3 }], ['pinni', 1.25, 2.65, 'wide angry open hips', { z: 1.2 }]], items: [{ o: talk('WHO...?', 1.7), at: [-.55, 4.5, 1.1], pop: 0.93 }, say('GRANDKIDS\' NAMES?', 0, 5.65, 0.17, '#2f7fd0', { hide: 0.89 }), say('HE FORGETS!', 0, 5.65, 0.93, '#e01b1b')], shake: [0.97] });
}

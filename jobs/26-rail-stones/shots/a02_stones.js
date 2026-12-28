// Pattaala kinda inni raallu evaru paaresaaru: who threw so many stones under the tracks.
import { WHO, Wd, alongS, coachW, flat, say, show } from './rail.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => alongS(st), cam: [3.0, 9.8, 8.6], who: [['guy', -.95, 2.4, [[0, 'wide up open ONE'], [2.07, 'dot worried flat THINK']], { z: .7, y: 1.2 }]], items: [{ o: coachW(4.6), at: [0, 3.0, 1.1], hop: [.04, 14] }, say('SO MANY STONES!', 0, 5.85, 1.17, '#1c1612', { hide: 2.05, z: 1.6 }), say('WHO THREW THEM?', 0, 5.85, 2.11, '#e01b1b', { z: 1.6 })] });
}

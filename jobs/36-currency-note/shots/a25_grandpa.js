// Maa taatayyaki tana notla numberlu annee gurte: Grandpa remembers all his notes' numbers.
import { REACH, Wd, homeS, numB, say, show } from './note.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], who: [['tata', -.95, 3.0, 'happy smug - REACH', { z: 1.0 }]], items: [...[['1234', 4.35], ['5678', 3.65], ['9012', 2.95]].map(([s, y], i) => ({ o: numB(s, 1.6), at: [.95, y, .8], pop: 0.99 + i * .35 })), say('MY GRANDPA...', 0, 5.65, 0.17, '#2f7fd0', { hide: 1.57 }), say('KNOWS THEM ALL!', 0, 5.65, 1.63, '#1f9d4d')] });
}

// Raaju ungaram ivvaboyaadu: the king offers his ring.
import { REACH, Wd, flat, palace, ringP, say, show } from './holmes.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => palace(st), cam: [2.9, 9.8, 8.7], who: [['king', -.9, 3.5, 'happy up grin REACH', { z: .8 }], ['holmes', 1.0, 3.0, [[0, 'dot up flat'], [1.23, 'half flat flat hips']], { z: 1.2 }]], items: [{ o: ringP(1.0), at: [.28, 3.95, 1.3], pop: 0.71, sway: [.1, 7] }, say('GOLD RING!', 0, 5.7, 0.73, '#ffd23c')] });
}

// Ilaanti brake ni kanipettindi Elisha Otis: Elisha Otis invented such a brake.
import { WHO, Wd, hallS, say, show, toph } from './lift.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => hallS(st), cam: [2.9, 9.8, 8.8], who: [['boss', 0, 3.1, 'happy up smile hips shirt:#4a4f57', { z: 1.2 }]], items: [{ o: toph(1.0), at: [0, 3.05, 1.5] }, say('WHO MADE IT?', 0, 5.75, 0.28, '#2f7fd0', { hide: 1.53 }), say('ELISHA OTIS', 0, 5.75, 1.59, '#1c1612')] });
}

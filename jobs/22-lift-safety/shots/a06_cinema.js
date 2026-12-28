// Cinemaallo ayite dhadel: in the movies it crashes.
import { Wd, boom, film, liftB, say, shaftS, show } from './lift.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shaftS(st, false), cam: [3.0, 9.6, 8.5], items: [{ o: film(4.0), at: [0, 3.0, 1.4] }, { o: liftB(1.7, 'shout'), at: [0, 7.2, .5], mv: [[0.13, 0.96, [0, 2.7, .5], 'in']] }, { o: boom('DHADEL!', 2.5), at: [0, 4.4, 1.0], pop: 0.98 }, say('IN MOVIES...', 0, 5.7, 0.13, '#ffd23c', { hide: 0.96, z: 1.6 })], shake: [[0.98, .14]] });
}

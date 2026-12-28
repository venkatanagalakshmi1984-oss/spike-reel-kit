// Holmes annaadu vaddu Irene photo ivvandi: Holmes says no, give me Irene's photo.
import { REACH, Wd, crossP, flat, palace, photoI, ringP, say, show } from './holmes.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => palace(st), cam: [2.9, 9.6, 8.4], who: [['holmes', -.85, 3.2, [[0, 'dot smug flat hips'], [0.98, 'half smug flat ONE'], [2.10, 'happy up smile REACH']], { z: 1.0 }]], items: [{ o: ringP(1.2), at: [.85, 3.5, 1.0], hide: 2.00 }, { o: crossP(1.1), at: [.85, 3.4, 1.3], pop: 1.00, hide: 2.00 }, { o: photoI(1.6), at: [.82, 3.4, 1.0], pop: 2.08, sway: [.05, 6] }, say('NO, THANKS!', 0, 5.6, 1.00, '#e01b1b', { hide: 2.00 }), say('HER PHOTO, PLEASE!', 0, 5.6, 2.42, '#8338ec')], shake: [1.04] });
}

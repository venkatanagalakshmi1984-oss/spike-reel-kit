// Takmani sabdam ventane kallu moosukuni devullandarinee pilichaadu: a small sound and he prays to every god.
import { HOLD, Wd, boom, liftS, say, show } from './lift.js';
export async function build({ dur = 4.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => liftS(st, '0'), cam: [2.9, 9.4, 8.4], who: [['babai', 0, 3.2, [[0, 'shock up open HOLD +sweat'], [1.90, 'happy worried wavy PRAY +sweat']], { z: 1.2, jit: .012 }]], items: [{ o: boom('TAK!', 1.5), at: [-1.0, 4.7, 1.0], pop: 0.08, hide: 1.70 }, say('HELP, ALL GODS!', 0, 4.65, 2.66, '#e01b1b')], shake: [[0.10, .08]] });
}

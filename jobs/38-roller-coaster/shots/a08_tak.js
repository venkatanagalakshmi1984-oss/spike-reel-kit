// Tak tak tak: the clicking sound.
import { Wd, boom, climbG, show, skyS } from './coaster.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = climbG([['babai', 'o', 0], ['guy', 'w', 0]], { w: 2.7 });
  return show(stage, dur, { set: st => skyS(st, '#b48ce8', '#f0e4ff'), cam: [3.0, 9.3, 8.2], items: [{ o: G, at: [0, 3.0, .3], jit: .012 }, { o: boom('TAK!', 1.3), at: [-1.1, 4.6, .9], pop: 0.11 }, { o: boom('TAK!', 1.3), at: [-.05, 5.1, 1.0], pop: 0.65 }, { o: boom('TAK!', 1.3), at: [.95, 5.5, 1.1], pop: 1.13 }], f: t => G.userData.set(t * .5), shake: [0.17, 0.69, 1.17] });
}

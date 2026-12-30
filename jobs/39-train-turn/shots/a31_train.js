// Nenoo railune: I am a train too.
import { Wd, flat, say, show, sofaP } from './trn.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [2.9, 9.3, 8.1], items: [{ o: sofaP(3.4, 'h'), at: [0, 2.5, .6], jit: .02 }, say('"I AM A TRAIN TOO!"', 0, 5.6, 0.12, '#e01b1b')], shake: [0.67] });
}

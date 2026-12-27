// Kaagitam chudataaru, ginjaki kotta dress: paper wraps it; the bean is proud of the new dress.
import { CHOC, Wd, bar, bow, flat, say, show, wrapped } from './choco.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd9f0', '#c26ad0'], cam: [3.0, 9.6, 8.7], items: [{ o: bar(2.0, 'calm', CHOC, false, false), at: [0, 3.1, .3], hide: 0.58 }, { o: wrapped(2.2, 'happy'), at: [0, 3.1, .5], pop: 0.58, sway: [.1, 6] }, { o: bow(.9), at: [0, 4.75, .9], pop: 1.23 }, say('NEW DRESS!', 0, 5.85, 1.68, '#e01b1b')], shake: [0.63] });
}

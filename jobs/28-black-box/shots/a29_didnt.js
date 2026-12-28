// Aayana vadalledu: he did not give up.
import { T, Wd, flat, recP, say, show } from './bbox.js';
export async function build({ dur = 1.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [2.9, 9.4, 8.5], who: [['boss', -.4, 3.2, 'happy angry grin UP shirt:#3a6ea5', { z: 1.2, bob: .1 }]], items: [{ o: recP(1.3, 'happy'), at: [1.05, 2.7, .9], hop: [.1, 9] }, say('HE DIDN\'T GIVE UP!', 0, 5.6, 0.47, '#e01b1b')] });
}

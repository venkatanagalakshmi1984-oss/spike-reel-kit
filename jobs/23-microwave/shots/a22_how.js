// Deenni elaa kanipettaaru: how was it found.
import { WHO, Wd, bulb2, flat, micro, pop, say, show } from './micro.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.6, 8.7], items: [{ o: micro(2.7, 'smug'), at: [0, 2.6, .3] }, { o: bulb2(1.4), at: [0, 4.55, .7], pop: 0.50, pulse: [.06, 10] }, say('WHO FOUND IT?', 0, 5.85, 0.84, '#e01b1b')] });
}

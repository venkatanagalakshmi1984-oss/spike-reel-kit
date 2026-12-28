// Ee idea elaa vachindi: whose idea was it.
import { Wd, atmP, bulb2, flat, say, show } from './cash.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.0, 9.6, 8.8], items: [{ o: atmP(1.6, 'IDEA?', 'happy'), at: [0, 2.35, .3] }, { o: bulb2(1.2), at: [0, 4.45, .7], pop: 1.30, pulse: [.06, 10] }, say('WHOSE IDEA?', 0, 5.98, 1.40, '#e01b1b')] });
}

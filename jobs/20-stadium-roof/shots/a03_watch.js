// Match antaa daanne choosaadu: he watches only the pillar.
import { Wd, flat, pillar, say, show, stadS } from './stadium.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stadS(st, true), cam: [3.0, 9.4, 8.5], who: [['babai', -1.05, 3.0, 'dot angry flat hips', { z: 1.0 }]], items: [{ o: pillar(1.5, 5.6, 'happy'), at: [.75, 2.9, .9], hop: [.05, 9] }, say('LIVE: PILLAR!', 0, 5.85, 1.11, '#e01b1b')] });
}

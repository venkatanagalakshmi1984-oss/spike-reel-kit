// Sir biryani eppudu: sir, when is the biryani.
import { REACH, Wd, biryaniP, cloudy, flat, say, show } from './holmes.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [2.9, 9.2, 8.5], who: [['thief', -.95, 3.0, [[0, 'dot up open REACH'], [0.93, 'wide up grin BELLY']], { z: 1.0 }]], items: [{ o: cloudy('', 2.4), at: [.68, 3.85, .4], pop: 0.23 }, { o: biryaniP(1.35), at: [.72, 4.02, .8], pop: 0.47, pulse: [.05, 9] }, say('BIRYANI WHEN?', 0, 5.55, 0.57, '#e01b1b')] });
}

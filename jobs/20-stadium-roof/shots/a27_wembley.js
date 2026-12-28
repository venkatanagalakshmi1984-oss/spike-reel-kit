// London Wembley stadium lo noota muppai moodu meterla arch undi: the 133 metre arch.
import { Wd, flat, say, show, wembley } from './stadium.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#dbe6f5', '#7f9ac2'], cam: [3.0, 9.8, 8.8], items: [{ o: wembley(3.8), at: [0, 2.95, .3], pop: 0.25 }, say('WEMBLEY, LONDON', 0, 5.75, 0.52, '#2f7fd0', { hide: 1.55 }), say('133 METRES!', 0, 5.75, 1.60, '#e01b1b')], shake: [1.65] });
}

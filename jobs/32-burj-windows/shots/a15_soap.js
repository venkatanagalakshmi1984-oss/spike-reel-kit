// Sabbu neellu rabbaru tudupu karra: soap water and a rubber wiper.
import { Wd, flat, say, show, soapB, sqzP } from './burjw.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.5, 8.4], items: [{ o: soapB(1.8), at: [-.9, 2.8, .5], pop: 0.10 }, { o: sqzP(1.7), at: [.95, 2.8, .5], pop: 1.00, sway: [.12, 7] }, say('SOAP WATER', 0, 5.65, 0.15, '#2f7fd0', { hide: 0.95 }), say('RUBBER WIPER', 0, 5.65, 1.00, '#e01b1b')] });
}

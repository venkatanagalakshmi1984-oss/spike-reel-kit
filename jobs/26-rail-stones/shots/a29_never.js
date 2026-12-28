// Meeru maatram pattaala meedaki eppudoo vellakandi chaalaa pramaadam: never go onto the tracks, it is very dangerous.
import { Wd, alongS, noSign, say, show, walkM } from './rail.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => alongS(st), cam: [3.0, 9.7, 8.5], items: [{ o: noSign(2.8, walkM), at: [0, 3.0, .8], pop: 0.37, pulse: [.03, 8] }, say('NEVER GO ON TRACKS!', 0, 5.7, 0.77, '#e01b1b', { hide: 2.47 }), say('VERY DANGEROUS', 0, 5.7, 2.53, '#1c1612')], shake: [2.57] });
}

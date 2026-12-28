// Elaa rendo bhaagamlo choodandi: how, see it in part two.
import { Wd, flame, flat, part2, say, shadowM, show } from './holmes.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#2b3f8c', '#10153a'], cam: [2.9, 9.4, 8.4], items: [{ o: shadowM(2.2), at: [0, 2.9, .3], hide: 0.63 }, { o: part2(3.3), at: [0, 3.5, .8], pop: 0.63, pulse: [.03, 9] }, { o: flame(1.0, 'none'), at: [-1.2, 2.3, 1.0], pop: 1.03, hop: [.1, 9] }, { o: flame(1.0, 'none'), at: [1.2, 2.3, 1.0], pop: 1.13, hop: [.1, 8] }, say('HOW?', 0, 5.5, 0.13, '#e01b1b')], shake: [0.65] });
}

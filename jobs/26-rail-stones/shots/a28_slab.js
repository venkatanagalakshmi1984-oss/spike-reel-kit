// Konni kotta lainlalo raalle undavu concrete e: some new lines have no stones, only concrete.
import { Wd, flat, say, show, slabT, stoneG } from './rail.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.7, 8.6], items: [{ o: slabT(3.7), at: [0, 2.8, .4] }, { o: stoneG(1.0, 'sad', 3), at: [0, 4.7, .6], pop: 1.43, hide: 2.33 }, say('SOME NEW LINES', 0, 5.75, 0.23, '#2f7fd0', { hide: 1.38 }), say('NO STONES!', 0, 5.75, 1.43, '#e01b1b', { hide: 2.33 }), say('ONLY CONCRETE', 0, 5.75, 2.37, '#1c1612')] });
}

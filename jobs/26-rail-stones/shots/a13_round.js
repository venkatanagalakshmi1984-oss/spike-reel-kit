// Mari nunnati gulakaraallu veyochugaa vaddu: why not smooth pebbles? No.
import { Wd, flat, redX, say, show, stoneG } from './rail.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.6, 8.6], items: [{ o: stoneG(1.7, 'happy', 1, false), at: [-.85, 2.4, .5], hop: [.08, 8] }, { o: stoneG(1.6, 'happy', 2, false), at: [.9, 2.35, .5], hop: [.08, 9] }, { o: stoneG(1.5, 'smug', 3, false), at: [0, 3.75, .5], hop: [.08, 7] }, { o: redX(2.4), at: [0, 3.0, 1.1], pop: 2.41 }, say('SMOOTH PEBBLES?', 0, 5.7, 0.67, '#2f7fd0', { hide: 2.37 }), say('NO!', 0, 5.7, 2.43, '#e01b1b')], shake: [2.45] });
}

// dongathanaalu aagipothaayi: a thief sack gets a big cross; the animals stare with open mouths.
import { Wd, beast, cross, jungle, move, say, show } from './sheru.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s), items: [{ o: beast('rabbit', 1.75, 'shock up/up'), at: [-1.35, 0, .3], hop: [.12, 8] }, { o: beast('tiger', 2.0, 'shock shrug/shrug'), at: [0, 0, -.2], hop: [.08, 7] }, { o: beast('deer', 1.8, 'shock up/up'), at: [1.35, 0, .2], hop: [.12, 9] }, say('THEFT', 0, 4.35, 0.13, '#ffffff', { z: 1 }), { o: cross(1.7), at: [0, 4.4, 1.15], pop: 0.78 }], shake: [[0.78, .09]], f: move(stage, dur, [0, 2.9, 7.9], [0, 3.1, 8.8], [0, 2.8, 0]) });
}

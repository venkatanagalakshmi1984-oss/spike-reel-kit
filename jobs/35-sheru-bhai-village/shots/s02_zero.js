// dongathanaalu aagipothaayi: THEFT gets a big cross; the villagers stare with open mouths.
import { Wd, cross, man, move, orchard, say, show } from './people.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s), items: [{ o: man('amma', 2.1, 'shock up/up'), at: [-1.35, 0, .4], hop: [.09, 8] }, { o: man('tata', 2.2, 'shock shrug/shrug'), at: [0, 0, 0], hop: [.07, 7] }, { o: man('tammi', 2.1, 'shock up/up'), at: [1.35, 0, .3], hop: [.1, 9] }, say('THEFT', 0, 4.6, 0.11, '#ffffff', { z: 1 }), { o: cross(1.7), at: [0, 4.65, 1.15], pop: 0.85 }], shake: [[0.85, .09]], f: move(stage, dur, [0, 2.9, 8.1], [0, 3.1, 9.0], [0, 2.85, 0]) });
}

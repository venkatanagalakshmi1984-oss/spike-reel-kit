// Bhai, neekemainaa pichchaa: the angry villagers shout at the boss.
import { Wd, man, move, orchard, pic, show, talk, txt } from './people.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => orchard(s), items: [{ o: man('mama', 2.1, 'angry up/up'), at: [-1.2, 0, -1.0], hop: [.1, 9] }, { o: man('tammi', 2.1, 'angry up/hips'), at: [1.2, 0, -1.0], hop: [.1, 8] }, { o: man('tata', 2.6, 'angry up/out'), at: [0, 0, .5], mood: talk(0.18, 1.65, 'angry up/out', 'shout up/up') }, { o: man('amma', 1.8, 'angry hips/up'), at: [-1.3, 0, 1.1], hop: [.1, 11] }, { o: man('akka', 1.8, 'shout up/hips'), at: [1.3, 0, 1.1], hop: [.1, 10] }, { o: pic(300, 300, .85, g => { txt(g, '?!', 150, 160, 220, '#e01b1b'); }), at: [1.2, 4.7, .8], pop: 1.29, sway: [.2, 10] }], shake: [[0.23, .05], [1.29, .07]], f: move(stage, dur, [0, 3.0, 9.2], [0, 2.95, 8.4], [0, 2.85, 0]) });
}

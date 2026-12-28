// Bhai, neekemainaa pichchaa: the angry animals shout at the boss.
import { Wd, beast, jungle, move, pic, show, talk, txt } from './sheru.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: s => jungle(s), items: [{ o: beast('bear', 1.95, 'angry up/up'), at: [-1.3, 0, -1.1], hop: [.12, 9] }, { o: beast('panther', 1.9, 'angry up/hips'), at: [1.3, 0, -1.1], hop: [.12, 8] }, { o: beast('tiger', 2.5, 'angry up/out'), at: [0, 0, .5], mood: talk(0.15, 1.58, 'angry up/out', 'shout up/up') }, { o: beast('rabbit', 1.45, 'angry hips/up'), at: [-1.25, 0, 1.2], hop: [.15, 11] }, { o: beast('deer', 1.5, 'shout up/hips'), at: [1.22, 0, 1.1], hop: [.13, 10] }, { o: pic(300, 300, .75, g => { txt(g, '?!', 150, 160, 220, '#e01b1b'); }), at: [1.25, 4.3, .8], pop: 1.20, sway: [.2, 10] }], shake: [[0.20, .05], [1.20, .07]], f: move(stage, dur, [0, 3.0, 9.0], [0, 2.9, 8.3], [0, 2.75, 0], [0, 2.75, 0]) });
}

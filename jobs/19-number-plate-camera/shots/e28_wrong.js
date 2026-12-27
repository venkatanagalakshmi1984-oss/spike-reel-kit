// Okkosaari idi koodaa tappugaa chaduvutundi: the computer mixes up 8 and B.
import { Wd, flat, pcP, pic, say, show, tile, txt } from './plate.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#7fb2e6'], cam: [3.0, 9.6, 8.8], items: [{ o: pcP(2.3, 'worry'), at: [0, 2.7, .4], jit: .012 }, { o: tile('8', 1.0), at: [-1.0, 4.5, .7], pop: 0.87 }, { o: tile('B', 1.0), at: [1.0, 4.5, .7], pop: 1.67 }, { o: pic(300, 300, .8, g => txt(g, '?', 150, 150, 260, '#e01b1b', 280, '#fff')), at: [0, 4.5, .8], pop: 1.77, sway: [.2, 8] }, say('8 OR B?', 0, 5.85, 2.07, '#ffd23c')] });
}

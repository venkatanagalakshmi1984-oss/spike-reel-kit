// Owner peru bayatiki vastundi: a card with Maavayya's face comes out.
import { Wd, cardO, flat, say, show } from './plate.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.0, 9.6, 8.7], who: [['mama', -.85, 1.5, 'shock worried wavy hips', { y: 2.35, z: .75, pop: 0.13 }]], items: [{ o: cardO(3.6), at: [0, 3.2, .4], pop: 0.03 }, say('OWNER NAME', 0, 5.6, 0.38, '#e01b1b')], shake: [0.93] });
}

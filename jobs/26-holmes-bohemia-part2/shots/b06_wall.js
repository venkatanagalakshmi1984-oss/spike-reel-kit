// Ekkadundo aa inti godake telusu: only the wall of the house knows where.
import { Wd, brickF, flat, say, show } from './holmes.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [2.9, 9.4, 8.4], items: [{ o: brickF(3.1, 'calm'), at: [0, 3.4, .4], mood: [[0, 'calm'], [1.17, 'smug']], sway: [.02, 5] }, say('WHERE IS IT?', 0, 5.6, 0.13, '#1c1612', { hide: 1.71 }), say('ASK THE WALL!', 0, 5.6, 1.73, '#e01b1b')] });
}

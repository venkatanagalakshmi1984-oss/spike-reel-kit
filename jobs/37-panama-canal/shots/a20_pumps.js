// Neellu ekkinchadaaniki pedda pumpulu kaavaalaa: are big pumps needed to raise the water.
import { Wd, flat, pumpE, say, show } from './canal.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.4], who: [['babai', -1.2, 2.7, 'dot worried flat THINK', { z: 1.0 }]], items: [{ o: pumpE(1.9, 'smug'), at: [.7, 3.0, .5], pop: 1.38, jit: .02 }, say('TO LIFT THE WATER...', 0, 5.75, 0.23, '#2f7fd0', { hide: 1.33 }), say('BIG PUMPS?', 0, 5.75, 1.38, '#e01b1b')] });
}

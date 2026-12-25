// Taatayya salahaa ichaadu, Inko car konukko vetakadaaniki: Taatayya proudly tells him to buy one more car to search.
import { Wd, carPic, flat, hall, say, show } from './park.js';
export async function build({ dur = 3.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  hall(stage);
  return show(stage, dur, { set: 'none', cam: [2.9, 9.8, 8.8], who: [['tata', -1.15, 2.9, [[0, 'dot smug - hips'], [1.37, 'happy smug - ONE']], { z: 1.7 }], ['babai', 1.15, 2.7, [[0, 'dot worried wavy THINK'], [2.57, 'half flat flat hips +sweat']], { z: 1.7 }]], items: [{ o: carPic(1.9, '#e63946', 'happy'), at: [0, 4.1, .8], pop: 1.57, hop: [.12, 9] }, say('BUY ONE MORE CAR!', 0, 5.6, 1.92, '#ffd23c')] });
}

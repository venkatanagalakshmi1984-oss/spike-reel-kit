// Idantaa vinna taatayya nuduti meeda nalla geetalu geesukuni: Taatayya paints black lines on his forehead.
import { Wd, bulb2, inkpot, room, say, show } from './barcode.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [3.0, 9.2, 8.0], who: [['tata', -.3, 3.5, 'happy smug - THINK', { z: 1.2, hide: 2.37 }], ['tatab', -.3, 3.5, 'happy up - hips', { z: 1.2, pop: 2.32 }]], items: [{ o: inkpot(1.0), at: [1.15, 2.6, 1.3], pop: 1.57 }, { o: bulb2(1.0), at: [-.3, 4.65, .8], pop: 0.87, hide: 2.27 }, say('LINES ON HEAD!', 0, 5.6, 2.37, '#e01b1b')], shake: [2.37] });
}

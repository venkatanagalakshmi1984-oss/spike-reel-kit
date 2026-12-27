// Aa sizelani batti computer ankelani kanipedutundi: the computer turns the widths into numbers.
import { Wd, bigCode, flat, pcP, say, show, tile } from './barcode.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.8, 8.9], items: [{ o: pcP(2.5, 'happy'), at: [0, 2.7, .3] }, { o: bigCode(1.45), at: [0, 4.5, .5], hide: 1.77 }, ...['8', '9', '0', '1', '2'].map((s, i) => ({ o: tile(s, .68), at: [0, 4.6, .8], pop: 1.79 + i * .08, mv: [[1.82 + i * .08, 2.17 + i * .08, [-1.5 + i * .75, 4.65, .8], 'out']] })), say('MEASURE...', 0, 5.95, 0.17, '#ffd23c', { hide: 1.77 }), say('NUMBERS!', 0, 5.8, 1.87, '#e01b1b')], shake: [1.87] });
}

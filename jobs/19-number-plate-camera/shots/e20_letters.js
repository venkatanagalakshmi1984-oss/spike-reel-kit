// Okko aksharam, okko anke vidadeesi chaduvutundi: scissors cut the plate into letter tiles.
import { Wd, flat, plateP, say, scissors, show, tile } from './plate.js';
export async function build({ dur = 4.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.8], items: [{ o: plateP(3.4, null, 'AP 09'), at: [0, 4.3, .3], hide: 1.03 }, { o: scissors(1.1), at: [-2.6, 3.9, 1], mv: [[0.33, 1.03, [1.6, 3.9, 1], 'lin'], [1.03, 1.33, [3.6, 3.9, 1], 'in']], rot: -1.2 }, ...['A', 'P', '0', '9'].map((c, i) => ({ o: tile(c, .82, i < 2 ? '#fff' : '#d9f6ff'), at: [-1.35 + i * .9, 4.3, .5], pop: 1.03, mv: [[1.23 + i * .3 + (i > 1 ? .2 : 0), 1.48 + i * .3 + (i > 1 ? .2 : 0), [-1.35 + i * .9, 2.8, .5], 'out']] })), say('ONE BY ONE', 0, 5.8, 2.98, '#e01b1b')] });
}

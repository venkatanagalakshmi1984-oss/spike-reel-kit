// Pellilo gulab jamun minge maa baabai laagaa: Baabai swallows gulab jamuns at a wedding.
import { Wd, bowl2, flat, jamun, say, show } from './barcode.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd98a', '#d9534a'], cam: [2.9, 9.8, 8.8], who: [['babai', -.65, 3.2, [[0, 'happy up grin BELLY'], [0.97, 'shock up open BELLY']], { z: 1.2, bob: .1, f: 9 }]], items: [{ o: bowl2(1.7), at: [1.05, 1.95, 1.3] }, ...[0, 1, 2, 3, 4].map(i => ({ o: jamun(.5), at: [1.05, 2.5, 1.6], mv: [[0.67 + i * .42, 1.02 + i * .42, [-.63, 2.3, 1.6], 'out']], pop: 0.57 + i * .42, hide: 1.06 + i * .42 })), say('WEDDING FOOD', 0, 5.75, 0.27, '#8338ec', { hide: 1.67 }), say('BABAI TOO!', 0, 5.75, 1.77, '#e01b1b')] });
}

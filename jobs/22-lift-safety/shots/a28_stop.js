// Lift konni angulaalu jaari aagipoyindi: it slips a few inches and stops.
import { Wd, hallS, heads, plat, railP, say, show } from './lift.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => hallS(st), cam: [3.2, 9.6, 8.5], who: [['boss', 0, 2.2, [[0, 'shock up - UP shirt:#4a4f57'], [1.95, 'happy up grin OPEN shirt:#4a4f57']], { z: .9, y: 2.3, bob: 0 }]], items: [{ o: plat(2.8), at: [0, 2.75, .8], mv: [[0.43, 1.03, [0, 2.35, .8], 'in']] }, { o: railP(7, .24), at: [-1.5, 3.2, .3] }, { o: railP(7, .24), at: [1.5, 3.2, .3] }, { o: heads(3.8, true), at: [0, .95, 1.3], hop: [.06, 9] }, say('A FEW INCHES...', 0, 5.75, 0.48, '#ffd23c', { hide: 1.88, z: 1.6 }), say('STOPPED!', 0, 5.75, 1.95, '#1f9d4d', { z: 1.6 })], shake: [[1.03, .1]] });
}

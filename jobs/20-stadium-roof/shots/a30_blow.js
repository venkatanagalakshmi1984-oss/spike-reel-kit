// Gaali vachindi pandirito paatu taatayya pakkintlo: the wind throws the shed and Taatayya next door.
import { Wd, flat, gust, houseN, say, shed, show, windP } from './stadium.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#b9cbd9', '#5a7086'], cam: [2.9, 9.8, 8.9], who: [['tata', -.4, 2.5, 'shock up - UP', { z: 1.1, y: .5, bob: .35, f: 7, tilt: -.25, mv: [[1.23, 2.43, 1.0]] }]], items: [{ o: shed(2.0), at: [-.4, 3.5, .7], rot: -.12, mv: [[1.03, 2.33, [.9, 4.5, .7]]], sway: [.12, 8] }, { o: windP(1.8, 'angry'), at: [-3.6, 4.6, .9], mv: [[0.13, 0.63, [-1.05, 4.7, .9], 'out']] }, { o: gust(1.5), at: [-.9, 2.4, 1.2], pop: 0.73, jit: .05 }, { o: houseN(1.5), at: [1.1, 1.5, .3], pop: 2.13 }, say('WIND IS HERE!', 0, 5.85, 0.13, '#1c1612', { hide: 2.43 }), say('HELLO, NEIGHBOUR!', 0, 5.85, 2.49, '#e01b1b')], shake: [0.73, 2.53] });
}

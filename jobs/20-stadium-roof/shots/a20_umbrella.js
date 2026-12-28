// Godugu laagaa egarestundi: it lifts the roof like an umbrella.
import { Wd, flat, gust, say, show, umb } from './stadium.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#b9cbd9', '#5a7086'], cam: [2.9, 9.6, 8.8], who: [['babai', .1, 2.6, 'shock up open UP', { z: 1.0, y: .5, bob: .3, f: 6, tilt: .15 }]], items: [{ o: umb(2.0), at: [.4, 3.72, .9], rot: -.25, bob: [.2, 6] }, { o: gust(1.6), at: [-1.0, 2.3, 1.2], jit: .05 }, say('LIKE AN UMBRELLA', 0, 5.75, 0.12, '#e01b1b')] });
}

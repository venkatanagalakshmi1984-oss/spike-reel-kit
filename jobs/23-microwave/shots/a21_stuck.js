// Pedda tarangaalu ayyo nenu pattanu: the big waves say, oh no, I do not fit.
import { T, Wd, flat, say, show, wallH, waveP } from './micro.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.6, 8.5], items: [{ o: wallH(.8, 5.4, .75), at: [.85, 3.0, .5] }, { o: waveP(2.1, 'happy'), at: [-2.2, 3.2, .7], mv: [[0.07, 0.97, [-.45, 3.2, .7], 'in']], mood: [[0, 'happy'], [1.02, 'worry'], [1.57, 'sad']], jit: .01 }, say('BIG WAVES...', 0, 5.75, 0.07, '#2f7fd0', { hide: 1.47, z: 1.2 }), say('I DON\'T FIT!', 0, 5.75, 1.63, '#e01b1b', { z: 1.2 })], shake: [[0.99, .09]] });
}

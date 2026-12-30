// Modati rahasyam chakramlo undi: the first secret is in the wheel.
import { Wd, flat, say, show, wheelF } from './trn.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e6d9ff', '#8f6fe0'], cam: [3.0, 9.4, 8.2], items: [{ o: wheelF(2.6, 'smug'), at: [0, 3.0, .5], pop: 0.19, hop: [.05, 7] }, say('SECRET NO. 1', 0, 5.65, 0.28, '#8338ec', { hide: 1.17 }), say('IT IS IN THE WHEEL!', 0, 5.65, 1.21, '#e01b1b')], shake: [1.28] });
}

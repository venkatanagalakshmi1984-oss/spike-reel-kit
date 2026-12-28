// Mari kappu kinda padadaa: will the roof not fall.
import { Wd, clothP, flat, say, show } from './stadium.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#e8705a'], cam: [2.9, 9.6, 8.7], who: [['babai', -.8, 2.9, 'shock worried wavy UP +sweat', { z: 1.1 }], ['pinni', .8, 2.7, 'shock worried open UP', { z: 1.1 }]], items: [{ o: clothP(3.7, 'worry'), at: [0, 4.2, .8], bob: [.16, 9], sway: [.05, 7] }, say('WILL IT FALL?', 0, 5.95, 0.60, '#ffd23c')] });
}

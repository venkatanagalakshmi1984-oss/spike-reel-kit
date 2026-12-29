// Mari daari tappadaa: won't it lose the way.
import { T, Wd, earthS, mark2, say, show, tbmS } from './metro.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(3.4, 'worry');
  return show(stage, dur, { set: st => earthS(st), cam: [3.0, 9.6, 8.4], items: [{ o: M, at: [0, 2.85, .5], sway: [.12, 5] }, { o: mark2('?'), at: [0, 4.5, .9], pop: 0.27, bob: [.1, 6] }, say('WON\'T IT GET LOST?', 0, 5.75, 0.48, '#e01b1b')] });
}

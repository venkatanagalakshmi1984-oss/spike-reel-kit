// Aa sabdam bhayapettadaaniki kaadu: that sound is not to scare you.
import { Wd, flat, ghostP, redX, say, show } from './coaster.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8c8f5', '#8a6bd0'], cam: [3.0, 9.4, 8.3], items: [{ o: ghostP(2.2), at: [0, 3.3, .5], bob: [.1, 5] }, { o: redX(2.0), at: [0, 3.3, 1.0], pop: 1.69 }, say('THAT SOUND IS...', 0, 5.75, 0.33, '#2f7fd0', { hide: 1.01 }), say('NOT TO SCARE YOU!', 0, 5.75, 1.05, '#e01b1b')], shake: [1.73] });
}

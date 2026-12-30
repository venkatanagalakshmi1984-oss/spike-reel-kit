// Ave metlu kindagaa tirigi mallee vastaayi: the same steps turn below and come back.
import { Wd, escP, flat, say, show } from './esc.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const E = escP(3.9, { mark: true });
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.6, 8.3], items: [{ o: E, at: [0, 3.25, .5] }, say('THE SAME STEPS...', 0, 5.75, 0.24, '#2f7fd0', { hide: 1.28 }), say('TURN BELOW...', 0, 5.75, 1.32, '#8338ec', { hide: 2.14 }), say('AND COME BACK!', 0, 5.75, 2.18, '#e01b1b')], shake: [2.50], f: t => E.userData.set(.22 + (t - 0.10) * .19) });
}

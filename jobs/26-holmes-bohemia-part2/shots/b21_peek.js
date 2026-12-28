// Holmes oka kannu terichi choosesaadu: Holmes opens one eye and sees it.
import { Wd, flat, peekP, say, show } from './holmes.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9c2ff', '#7a4fc0'], cam: [2.9, 9.4, 8.4], items: [{ o: peekP(3.3), at: [0, 3.35, .5], mood: [[0, 'closed'], [1.27, 'peek']], pulse: [.015, 5] }, say('SLEEPING...', 0, 5.55, 0.13, '#2f7fd0', { hide: 1.23 }), say('ONE EYE OPEN!', 0, 5.55, 1.27, '#e01b1b')], shake: [1.33] });
}

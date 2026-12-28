// Holmes gaaroo mee natana adirindi: Mr Holmes, your acting was superb.
import { Wd, flat, say, show, trophyP } from './holmes.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [2.9, 9.6, 8.5], who: [['fatherr', -.9, 3.2, [[0, 'half worried wavy BELLY'], [1.77, 'happy up grin wave']], { z: 1.0 }]], items: [{ o: trophyP(1.7), at: [.8, 3.4, 1.0], pop: 1.37, sway: [.06, 8] }, say('GREAT ACTING!', 0, 5.6, 1.79, '#1f9d4d')], shake: [1.42] });
}

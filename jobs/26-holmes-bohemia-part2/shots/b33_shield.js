// Photo naa rakshana kosame: the photo is only for my safety.
import { Wd, flat, photoK, say, shieldP, show } from './holmes.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [2.9, 9.4, 8.5], items: [{ o: shieldP(2.7), at: [0, 3.3, .4], pop: 0.89, pulse: [.03, 8] }, { o: photoK(1.35), at: [0, 3.4, .8], pop: 0.23 }, say('ONLY FOR SAFETY!', 0, 5.6, 1.21, '#2f7fd0')], shake: [0.93] });
}

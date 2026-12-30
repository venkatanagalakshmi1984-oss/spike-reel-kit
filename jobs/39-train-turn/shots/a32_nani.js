// Daari mee naayanamma maarustundi: your grandma changes my way.
import { REACH, Wd, arrow2, homeS, say, show } from './trn.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.2], who: [['tata', -1.0, 2.8, 'happy up - hips', { z: .9 }], ['amma', .95, 2.8, 'wide angry open REACH hairc:#cfcfcf', { z: 1.0 }]], items: [{ o: arrow2(1.3, '#1f9d4d'), at: [0, 4.2, .9], pop: 0.17, rot: .5, hide: 0.77 }, { o: arrow2(1.3, '#e01b1b'), at: [0, 4.2, .9], rot: Math.PI - .5, pop: 0.77 }, say('GRANDMA IS THE SWITCH!', 0, 5.6, 0.75, '#e01b1b')], shake: [1.37] });
}

// Maa naayanamma daanni pattukuni, idi nannu laakkeltondi: Grandma holds it and says it is pulling me.
import { REACH, Wd, mallS, railB, say, show, talk } from './esc.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.5, 8.3], who: [['amma', -1.2, 2.7, [[0, 'dot up smile REACH hairc:#cfcfcf'], [1.83, 'shock worried open REACH hairc:#cfcfcf +sweat']], { z: 1.1, mv: [[1.83, 3.13, .5]] }]], items: [{ o: railB(4.6), at: [0, 1.22, .8] }, { o: talk('IT IS PULLING ME!', 2.6), at: [.1, 4.05, 1.3], pop: 1.83 }, say('GRANDMA HOLDS IT...', 0, 5.75, 0.39, '#2f7fd0', { hide: 1.79 }), say('"HELP!"', 0, 5.75, 1.83, '#e01b1b')], shake: [2.33] });
}

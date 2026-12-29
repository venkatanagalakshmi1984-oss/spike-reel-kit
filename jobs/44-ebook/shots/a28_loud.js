// Gattigaa chadavandi: read it aloud.
import { REACH, Wd, homeS, lionB, say, show, talk } from './ebook.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#ffd9ec'), cam: [2.9, 9.3, 8.2], who: [['pinni', -1.0, 2.8, 'happy up open REACH', { z: 1.0 }]], items: [{ o: lionB(1.6), at: [.75, 2.75, 1.0], hop: [.04, 7] }, { o: talk('BLA BLA!', 1.8), at: [.5, 3.95, .9], pop: 0.12, pulse: [.05, 10] }, say('READ IT ALOUD', 0, 5.6, 0.09, '#2f7fd0')] });
}

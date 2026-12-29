// Mic nokki maatlaadandi, ade raasestundi: press the mic and talk, it writes by itself.
import { REACH, Wd, clamp01, docW, homeS, micP, say, show, soundW } from './ebook.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = docW(2.3, { t: 'MY BOOK' });
  return show(stage, dur, { set: st => homeS(st, '#d9f0e2'), cam: [3.0, 9.7, 8.4], who: [['tata', -1.25, 2.8, 'happy up - REACH', { z: .9 }]], items: [{ o: D, at: [.65, 4.05, .4] }, { o: micP(1.05), at: [.65, 2.62, 1.0], pop: 0.09, pulse: [.07, 9] }, { o: soundW(.9), at: [-.4, 3.55, 1.1], pop: 0.65, pulse: [.12, 12], hide: 1.83 }, say('PRESS THE MIC, TALK', 0, 5.8, 0.13, '#2f7fd0', { hide: 1.39 }), say('IT WRITES ITSELF!', 0, 5.8, 1.43, '#1f9d4d')], f: t => D.userData.set(clamp01((t - 0.73) / 1.8)) });
}

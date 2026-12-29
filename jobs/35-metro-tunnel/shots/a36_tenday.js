// Adi rojuki padi meeterlu: it goes ten metres a day.
import { REACH, Wd, homeS, say, show, tbmS } from './metro.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(2.15, 'smug');
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], who: [['amma', -1.1, 3.0, 'happy up open REACH hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.0 }]], items: [{ o: M, at: [.62, 3.4, .6], pop: 0.07 }, say('IT GOES 10 m A DAY', 0, 5.65, 0.30, '#2f7fd0')], f: t => M.userData.turn(t * 4) });
}

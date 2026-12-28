// Lopala okaayana tea taagutoo kitikee vaipu choosaadu: inside, a man drinking tea looks at the window.
import { REACH, Wd, flat, homeS, say, show, teaP, winP } from './burjw.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#dfe9f0'), cam: [2.9, 9.7, 8.6], who: [['boss', -.85, 3.0, [[0, 'happy up smile REACH'], [2.60, 'dot up flat REACH']], { z: 1.1 }]], items: [{ o: winP(1.7, 'none'), at: [.9, 2.8, .4] }, { o: teaP(.65), at: [-.12, 2.05, 1.3], bob: [.03, 4] }, say('TEA TIME...', 0, 5.7, 1.21, '#2f7fd0')] });
}

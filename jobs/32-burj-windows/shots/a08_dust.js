// Dummu nerugaa kitikeela meedaki memu vachchesaam: dust goes straight to the windows, we are here.
import { Wd, dustP, say, show, skyS, winP } from './burjw.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.7, 8.5], items: [{ o: winP(2.7, 'worry'), at: [.45, 2.7, .4], mood: [[0, 'worry'], [1.37, 'shout']] }, ...[[-.35, 3.6, 1.2], [.9, 3.3, 1.1], [.2, 1.9, 1.3], [1.2, 1.9, 1.0]].map(([x, y, w], i) => ({ o: dustP(w, i % 2 ? 'smug' : 'happy'), at: [-3.6 - i * .4, y + 1, .8 + i * .05], mv: [[0.07 + i * .15, 1.37 + i * .15, [x, y, .8 + i * .05], 'in']] })), say('STRAIGHT TO THE GLASS', 0, 5.75, 0.47, '#2f7fd0', { hide: 2.12 }), say('WE ARE HERE!', 0, 5.75, 2.17, '#e01b1b')], shake: [1.37, 1.67] });
}

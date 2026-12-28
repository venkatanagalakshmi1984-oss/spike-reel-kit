// Daaniki nichena ekkada dorukutundi: where do you get a ladder for that.
import { Wd, dubS, flat, ladP, say, show, towP } from './burjw.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dubS(st), cam: [3.0, 9.8, 8.7], who: [['babai', -1.05, 2.3, 'dot worried flat THINK', { z: 1.2 }]], items: [{ o: towP(1.9, 5.0, 'smug'), at: [.75, 2.85, .4] }, { o: ladP(.6, 1.7), at: [-.15, 1.2, 1.1], rot: -.18 }, say('WHICH LADDER?', 0, 5.85, 0.49, '#8338ec', { z: 1.6 })] });
}

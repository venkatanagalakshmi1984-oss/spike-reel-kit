// Pani lenappudu avi lopala daakkuntaayi: when there is no work they hide inside.
import { Wd, glassS, machP, say, show, shutP, zzz } from './burjw.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => glassS(st), cam: [3.0, 9.6, 8.5], items: [{ o: machP(2.8, 'sleepy'), at: [0, 3.2, .4], mv: [[0.53, 1.63, [0, 1.75, .4]]] }, { o: shutP(3.6), at: [0, 1.5, .8] }, { o: zzz(1.0), at: [1.0, 3.9, 1.0], pop: 1.53 }, say('NO WORK? HIDE!', 0, 5.7, 0.97, '#8338ec')] });
}

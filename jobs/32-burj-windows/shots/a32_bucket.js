// Idi vinna naayanamma taatayyaki bucket ichindi: Naayanamma gives Taatayya a bucket.
import { REACH, Wd, homeS, say, show, soapB } from './burjw.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.7, 8.6], who: [['amma', -1.05, 3.0, 'happy up grin REACH hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.0 }], ['tata', 1.05, 3.0, [[0, 'happy up - hips'], [2.13, 'shock worried - hips +sweat']], { z: 1.0 }]], items: [{ o: soapB(.95), at: [-.4, 1.7, 1.3], mv: [[1.33, 2.13, [.55, 1.5, 1.3]]] }, say('YOUR TURN, GRANDPA!', 0, 5.65, 1.38, '#8338ec')] });
}

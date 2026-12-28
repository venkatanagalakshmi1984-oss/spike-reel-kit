// Kaani tarangaalu anni chotlaa samaanamgaa padavu: the waves do not land evenly.
import { Wd, ovenS, plateT, say, show, waveP } from './micro.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => ovenS(st), cam: [3.0, 9.8, 8.7], items: [{ o: plateT(3.6, true), at: [0, 2.5, .4] }, { o: waveP(1.3, 'happy'), at: [-.95, 4.3, .8], bob: [.12, 9] }, { o: waveP(1.3, 'happy'), at: [.95, 4.3, .8], bob: [.12, 10] }, say('HOT AND COLD SPOTS', 0, 5.75, 1.33, '#e01b1b')] });
}

// Laser computer daari choopistaayi: a laser and a computer show the way.
import { Wd, arrow2, laserB, pcP, say, show, tubeS } from './metro.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => tubeS(st), cam: [3.0, 9.6, 8.4], items: [{ o: laserB(1.9), at: [-.95, 3.9, .6], pop: 0.15 }, { o: pcP(1.7, 'happy'), at: [.95, 2.6, .6], pop: 0.81 }, { o: arrow2(1.1, '#1f9d4d'), at: [-.9, 2.5, .8], pop: 1.37, bob: [.1, 8] }, say('LASER + COMPUTER', 0, 5.75, 0.27, '#2f7fd0', { hide: 1.39 }), say('SHOW THE WAY!', 0, 5.75, 1.45, '#1f9d4d')] });
}

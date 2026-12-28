// Gaallo chakram tiragadu: in the air the wheel does not turn.
import { Wd, gearP, say, show, skyS, zzz } from './ptyre.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.5], items: [{ o: gearP(1.7, 'sleepy'), at: [0, 3.9, .5], bob: [.04, 3] }, { o: zzz(1.0), at: [1.15, 3.9, .8], pop: 0.47 }, say('IN THE AIR: NOT TURNING', 0, 5.75, 0.47, '#2f7fd0', { z: 1.6 })] });
}

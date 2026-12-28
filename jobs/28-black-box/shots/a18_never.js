// Mallee alaa jaragakundaa aapadaaniki: so that it never happens again.
import { Wd, jetP, say, shieldP, show, skyS } from './bbox.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.5, 8.4], items: [{ o: shieldP(2.4), at: [0, 2.6, .5], pop: 0.20, pulse: [.03, 7] }, { o: jetP(1.8, 'happy'), at: [0, 4.6, .8], bob: [.07, 5] }, say('NEVER AGAIN', 0, 5.8, 0.58, '#1f9d4d')] });
}

// Mundu oka pedda gundrati chakram: at the front, a big round wheel.
import { Wd, earthS, say, show, tbmF } from './metro.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmF(3.5, 'happy');
  return show(stage, dur, { set: st => earthS(st), cam: [3.0, 9.7, 8.4], items: [{ o: M, at: [0, 3.2, .5], pop: 0.20 }, say('A BIG ROUND WHEEL', 0, 5.8, 0.61, '#1f9d4d')], f: t => M.userData.turn(-t * 1.2) });
}

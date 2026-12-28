// Idi lift speed ni kaapalaa kaase oka chakram: a wheel that watches the lift speed.
import { Wd, dialS, govW, say, shaftS, show } from './lift.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = dialS(1.7);
  return show(stage, dur, { set: st => shaftS(st, false), cam: [3.0, 9.8, 8.7], items: [{ o: govW(2.1, 'happy'), at: [-.75, 3.9, .6] }, { o: D, at: [1.0, 2.75, .7] }, say('SPEED GUARD', 0, 5.75, 0.77, '#ffd23c')], f: t => D.userData.set(.3 + .06 * Math.sin(t * 6)) });
}

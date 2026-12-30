// Venaka chinna rekkalu koodaa untaayi: there are small wings at the back too.
import { Wd, arrow2, deepS, finZ, say, show } from './sub.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = finZ(3.7);
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.4, 8.2], items: [{ o: F, at: [0, 3.3, .5] }, { o: arrow2(.8, '#e01b1b'), at: [-.75, 4.35, .9], rot: -Math.PI / 2, pop: 0.70, bob: [.1, 8] }, say('SMALL WINGS AT THE BACK', 0, 5.65, 0.74, '#8338ec')], f: t => F.userData.set(.5 * Math.sin((t - 0.10) * 4)) });
}

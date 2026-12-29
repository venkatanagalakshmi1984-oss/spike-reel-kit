// Ika nee batuku neede: now you are on your own.
import { Wd, craneG, drop, say, show, siteS } from './crane.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(1, 3.0, 'worry', .7);
  return show(stage, dur, { set: st => siteS(st), cam: [2.9, 9.5, 8.2], items: [{ o: C, at: [0, 2.1, .5], jit: .012 }, { o: drop(.35), at: [.75, 3.9, .9], pop: 0.57, bob: [.1, 6] }, say('YOU\'RE ON YOUR OWN!', 0, 5.6, 0.47, '#8338ec')] });
}

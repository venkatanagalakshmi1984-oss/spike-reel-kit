// Gudi mundu manta pedite neella baruvu: a fire is lit in front; hot air moves water into a bucket.
import { Wd, desert, fire, flow, pail, say, show, temple } from './doors.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = fire(1.4), w = flow(scene, 50, '#58b9f5', .07, .3);
  return show(stage, dur, { set: 'desert', cam: [3.1, 10, 9], items: [{ o: temple(3.6), at: [0, 3.9, -1.4] }, { o: F, at: [-1.05, 3.0, .8], pop: 0.60 }, { o: pail(1.4, .2), at: [1.0, 2.6, .8], hide: 1.93 }, { o: pail(1.4, .75), at: [1.0, 2.6, .8], pop: 1.93 }, say('FIRE', -1.05, 4.5, 0.63, '#ff7a1a', { w: 1.5 }), say('WATER WEIGHT', .7, 5.3, 1.73, '#2f7fd0', { w: 2.3 })], f: t => { F.userData.tick(t); w(t, t > 1.33 ? 1 : 0, [-.6, 2.2, 1], [.95, 3.1, 1], .5, .2, 1.4); } });
}

// Aa matti machine lopala nunchi venakki velli bayatiki vachestundi: the soil goes back through the machine and out.
import { Wd, arrow2, beltP, say, show, soilP, tbmS, tubeS } from './metro.js';
export async function build({ dur = 3.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(3.2, 'happy');
  return show(stage, dur, { set: st => tubeS(st), cam: [3.0, 9.7, 8.5], items: [{ o: M, at: [.0, 3.6, .5], jit: .012 }, { o: beltP(4.6), at: [-.1, 2.15, .6] }, ...Array.from({ length: 6 }, (_, i) => ({ o: soilP(.75), at: [1.9, 2.62, .8 + i * .01], mv: [[0.37 + i * .5, 2.57 + i * .5, [-3.2, 2.62, .8 + i * .01], 'lin']], pop: 0.37 + i * .5 })), { o: arrow2(1.2, '#e01b1b'), at: [-1.0, 4.75, .9], rot: Math.PI, pop: 1.97, bob: [.08, 8] }, say('SOIL COMES IN...', 0, 5.8, 0.37, '#8a6a44', { hide: 1.92 }), say('AND GOES OUT BEHIND', 0, 5.8, 1.99, '#e01b1b')], f: t => M.userData.turn(t * 5) });
}

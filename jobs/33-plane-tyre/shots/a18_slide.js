// Nela tagalagaane okka kshanam jaarutundi sarr: when it touches the ground it slides for a moment, screech.
import { Wd, gearP, runS, say, show, skidP, smokeP } from './ptyre.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = gearP(1.7, 'shout');
  return show(stage, dur, { set: st => runS(st), cam: [3.0, 9.6, 8.4], items: [{ o: G, at: [-.7, 4.6, .6], mv: [[0.03, 0.43, [-.7, 3.45, .6], 'in'], [2.03, 3.03, [.6, 3.45, .6], 'lin']] }, { o: skidP(1.7), at: [-.6, 1.65, .5], pop: 2.23 }, { o: smokeP(1.6), at: [-.8, 2.0, .9], pop: 2.18, grow: [2.23, 3.43, .6, 1.2] }, say('TOUCH...', 0, 5.75, 0.41, '#2f7fd0', { z: 1.6, hide: 2.13 }), say('IT SLIDES!', 0, 5.75, 2.17, '#ff7a1a', { z: 1.6, hide: 3.05 }), say('SCREECH!', 0, 5.75, 3.09, '#e01b1b', { z: 1.6 })], shake: [0.43, [3.13, .1]], f: t => G.userData.turn(t < 2.43 ? 0 : (t - 2.43) * (t - 2.43) * 7) });
}

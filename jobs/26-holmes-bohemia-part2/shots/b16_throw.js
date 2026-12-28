// Ante Watson rocket visiri arichaadu: Watson throws the rocket and shouts.
import { REACH, Wd, flat, london, rocketP, say, show, steam } from './holmes.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = steam(stage.scene, 14, '#ffffff', .3);
  return show(stage, dur, { set: st => london(st, 'villa'), cam: [2.9, 9.8, 8.7], who: [['watson', -.9, 3.1, [[0, 'wide angry flat REACH'], [1.50, 'wide angry shout PUSH']], { z: 1.1 }]], items: [{ o: rocketP(.8), at: [-.1, 3.5, 1.3], rot: -.5, mv: [[1.55, 1.90, [.95, 4.25, .6], 'out'], [1.90, 2.30, [2.6, 3.6, -2.4], 'in']] }, say('NOW!', 0, 5.6, 0.14, '#ffd23c', { hide: 1.50 }), say('THROW!', 0, 5.6, 1.60, '#e01b1b')], f: t => S(t, t > 1.55 && t < 2.30 ? .8 : 0, .9, 3.9, .7, .8, .5), shake: [1.65] });
}

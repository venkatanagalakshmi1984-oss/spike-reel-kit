// Padihedu nuvvu choostaavu gamaninchavu: seventeen, you see but you do not notice.
import { T, Wd, clamp01, counter, say, show, stairs } from './holmes.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.5, 1.25, '#14181c', '#ffd23c');
  return show(stage, dur, { set: st => stairs(st), cam: [2.9, 9.6, 8.5], who: [['holmes', -.85, 3.2, [[0, 'happy up grin ONE'], [0.93, 'dot smug smirk point']], { z: 1.1 }], ['watson', 1.05, 2.8, [[0, 'shock up open'], [2.05, 'half worried frown']], { z: 1.3 }]], items: [{ o: C, at: [0, 4.3, .7], s: .86, pop: 0.11 }, say('17 STEPS!', 0, 5.65, 0.17, '#1f9d4d', { hide: 1.97 }), say('YOU DON\'T NOTICE!', 0, 5.65, 2.05, '#e01b1b')], f: t => C.userData.set(String(Math.round(17 * clamp01((t - 0.11) / .5)))), shake: [0.62] });
}

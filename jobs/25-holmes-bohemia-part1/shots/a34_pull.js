// Ey nuvvu raa ani Holmes ne laagaaru: hey you, come, and they pull Holmes in.
import { HOLD, Wd, church, flat, say, show } from './holmes.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => church(st), cam: [2.9, 9.8, 8.7], who: [['norton', -.95, 3.1, [[0, 'wide angry shout point'], [1.60, 'wide angry grin PUSH']], { z: 1.1 }], ['groom', 1.7, 3.0, [[0, 'dot up flat'], [0.20, 'wide up open'], [1.60, 'shock worried shout HOLD +sweat']], { z: 1.3, mv: [[1.60, 2.20, .7]], tilt: .1 }]], items: [say('HEY, YOU! COME!', 0, 5.6, 0.12, '#e01b1b')], shake: [[1.70, .07]] });
}

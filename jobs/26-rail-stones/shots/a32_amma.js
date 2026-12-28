// Naayanamma andi ika nuvve sleeper: Naayanamma says, now you are the sleeper.
import { HOLD, REACH, Wd, flat, homeS, say, show } from './rail.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['amma', -.95, 3.0, [[0, 'dot angry flat hips hairc:#c9ccd1 shirt:#8f5bd6'], [1.07, 'wide angry grin REACH hairc:#c9ccd1 shirt:#8f5bd6']], { z: 1.1 }], ['tata', .95, 2.9, [[0, 'happy up - hips'], [1.57, 'shock worried - HOLD +sweat']], { z: 1.1 }]], items: [say('NOW YOU ARE THE SLEEPER!', 0, 5.6, 1.17, '#e01b1b')], shake: [1.82] });
}

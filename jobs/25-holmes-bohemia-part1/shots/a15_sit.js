// Holmes cool gaa annaadu koorchondi mahaaraajaa: Holmes says calmly, sit down, Your Majesty.
import { Wd, baker, say, show } from './holmes.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 8.8], who: [['holmes', -1.0, 3.0, [[0, 'half smug smirk hips'], [1.89, 'happy smug smirk point']], { z: 1.2 }], ['kingm', 1.0, 3.6, [[0, 'dot none smile hips'], [2.33, 'dot none open shrug +sweat']], { z: .8 }]], items: [say('SIT, YOUR MAJESTY!', 0, 5.65, 2.31, '#e01b1b')], shake: [2.38] });
}

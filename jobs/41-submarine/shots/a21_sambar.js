// Maa amma sambar ki koodaa idi kaavaali: my mother's sambar needs this too.
import { Wd, homeS, potS, say, show } from './sub.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.2], who: [['amma', -1.0, 2.8, 'wide angry open hips', { z: 1.0 }]], items: [{ o: potS(1.7), at: [.85, 3.0, .9], pop: 0.65, hop: [.05, 8] }, say('MOM\'S SAMBAR', 0, 5.6, 0.37, '#2f7fd0', { hide: 1.73 }), say('NEEDS THIS TOO!', 0, 5.6, 1.77, '#e01b1b')], shake: [2.07] });
}

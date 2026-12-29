// Digaaka taatayya annaadu, naakem bhayam ledu: after getting off, Grandpa said, I am not scared.
import { M, Wd, parkS, say, show } from './coaster.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => parkS(st), cam: [2.9, 9.3, 8.2], who: [['tata', 0, 3.2, [[0, 'happy smug - hips'], [1.57, 'dot angry - hips']], { z: .8 }]], items: [say('GRANDPA GETS OFF', 0, 5.65, 0.27, '#2f7fd0', { hide: 1.57 }), say('"I\'M NOT AFRAID!"', 0, 5.65, 1.63, '#1f9d4d')] });
}

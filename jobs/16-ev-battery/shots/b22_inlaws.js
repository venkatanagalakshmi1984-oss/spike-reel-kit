// Attaa kodalla madhya maa maavayya laagaa: Maavayya is stuck between two shouting ladies.
import { Wd, room, say, show } from './ev.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9], who: [['amma', -1.3, 2.7, 'wide angry shout PUSH', { z: 1.4, bob: .1, f: 13 }], ['lady', 1.3, 2.7, 'wide angry shout UP shirt:#2f7fd0', { z: 1.4, bob: .1, f: 15 }], ['mama', 0, 2.9, [[0, 'dot worried wavy hips +sweat'], [1.30, 'shock worried wavy OPEN +sweat']], { z: 1.8 }]], items: [say('IN THE MIDDLE', 0, 5.6, 1.20, '#ffd23c')], shake: .012 });
}

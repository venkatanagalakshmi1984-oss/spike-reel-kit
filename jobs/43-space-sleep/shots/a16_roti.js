// Anduke bread badulu chapati laanti rotte: so instead of bread, a flat bread like chapati.
import { Wd, breadP, flat, redX, rotiP, say, show } from './spc.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.4, 8.2], items: [{ o: breadP(1.4, 'sad'), at: [-1.0, 4.2, .4], pop: 0.67 }, { o: redX(1.1), at: [-1.0, 4.2, .9], pop: 1.19 }, { o: rotiP(2.2, 'happy'), at: [.5, 3.1, .6], pop: 1.83, hop: [.06, 8] }, say('NO BREAD...', 0, 5.65, 0.67, '#2f7fd0', { hide: 1.79 }), say('A CHAPATI!', 0, 5.65, 1.83, '#1f9d4d')], shake: [1.97] });
}

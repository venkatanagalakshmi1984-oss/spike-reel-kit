// Maa tammudu koodaa ilaage peragaalani: my little brother also wants to grow like this.
import { Wd, arrow2, homeS, say, show } from './crane.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.4, 8.4], who: [['guy', 0, 2.6, [[0, 'happy up smile hips'], [1.37, 'happy up grin UP']], { z: 1.1, bob: .16 }]], items: [{ o: arrow2(1.0, '#1f9d4d'), at: [1.35, 3.0, .9], rot: Math.PI / 2, pop: 1.43, bob: [.14, 8] }, say('ME TOO!', 0, 5.6, 0.67, '#2f7fd0', { hide: 1.43 }), say('I WANT TO GROW!', 0, 5.6, 1.47, '#e01b1b')] });
}

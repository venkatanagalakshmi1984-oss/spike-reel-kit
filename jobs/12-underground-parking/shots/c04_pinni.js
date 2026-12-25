// Intlo pedite pinni fine: the car stands in the hall; Pinni is angry with her own fine.
import { Wd, carPic, room, say, show } from './park.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9], who: [['pinni', -1.3, 2.9, 'wide angry shout PUSH', { z: 1.9, bob: .14, f: 14 }]], items: [{ o: carPic(3.0, '#2f7fd0', 'worry'), at: [.6, 2.0, .9], jit: .015 }, say('PINNI FINE!', 0, 5.6, 0.56, '#e01b1b')], shake: [[0.63, .07]] });
}

// Ammo naaku oopiri aadatledu: oh no, I cannot breathe.
import { T, Wd, flat, nozP, say, show } from './pump.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.4, 8.2], items: [{ o: nozP(3.2, 'shout', '#c8322a'), at: [0, 2.9, .5], jit: .03, mood: [[0, 'shout'], [1.03, 'worry'], [1.43, 'shout']] }, say('I CAN\'T BREATHE!', 0, 5.65, 0.78, '#1c1612')], shake: [[0.13, .1]] });
}

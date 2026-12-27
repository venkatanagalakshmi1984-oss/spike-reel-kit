// Appudu nannu evaroo fridge lo daachukoledu: the fridge turns its back on the little bean.
import { Wd, bean, cross, fridge3, room, say, show } from './choco.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 8.9], items: [{ o: fridge3(1.95), at: [-.9, 3.35, .3], mood: [[0, 'happy'], [0.63, 'angry']] }, { o: bean(1.0, 'sad'), at: [1.1, 2.9, 1.4], hop: [.05, 6] }, { o: cross(1.3), at: [-.9, 3.0, 1.0], pop: 1.48 }, say('NO ENTRY!', 0, 5.85, 1.48, '#e01b1b')], shake: [1.48] });
}

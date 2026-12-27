// Maa maavayya kotta car lo rayyimani vellaadu: Maavayya's new red car races past.
import { Wd, carS, road, say, show, speedL } from './plate.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.8, 9], items: [{ o: carS(3.8, '#e63946', 'happy'), at: [-5, 2.2, 1.0], mv: [[0, 1.90, [-.1, 2.2, 1.0], 'out'], [2.55, 3.15, [6.6, 2.2, 1.0], 'in']], hop: [.05, 16] }, { o: speedL(1.6), at: [-7.4, 2.7, .9], mv: [[0, 1.90, [-2.4, 2.7, .9], 'out'], [2.55, 3.15, [4.0, 2.7, .9], 'in']] }, say('ZOOOM!', 0, 5.5, 1.82, '#e01b1b')], shake: [1.85] });
}

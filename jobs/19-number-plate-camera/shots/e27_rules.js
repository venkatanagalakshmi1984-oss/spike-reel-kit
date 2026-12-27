// Alaantivi rules ki viruddham: an angry rule book jumps on the fancy plate.
import { Wd, cross, fancy, flat, lawB, say, show } from './plate.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd1c2', '#e0533a'], cam: [3.0, 9.6, 8.7], items: [{ o: fancy(2.9), at: [0, 2.35, .4] }, { o: lawB(1.9), at: [0, 7.4, .9], mv: [[0.30, 0.60, [0, 4.0, .9], 'in']] }, { o: cross(1.8), at: [0, 2.4, 1.1], pop: 1.05 }, say('AGAINST THE RULES', 0, 5.9, 1.05, '#e01b1b')], shake: [0.60, 1.07] });
}

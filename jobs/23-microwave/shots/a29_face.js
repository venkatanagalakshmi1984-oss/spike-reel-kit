// Okaayana mukham meede omelette: an omelette on one man's face.
import { Wd, flat, omel, say, show } from './micro.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [2.9, 9.2, 8.2], who: [['boss', 0, 3.3, 'dot worried wavy OPEN shirt:#ffffff', { z: 1.0 }]], items: [{ o: omel(1.15), at: [.08, 2.95, 1.5], rot: .2, mv: [[0.27, 1.67, [.08, 2.82, 1.5]]] }, say('FACE OMELETTE!', 0, 5.5, 1.03, '#e01b1b')], shake: [1.05] });
}
